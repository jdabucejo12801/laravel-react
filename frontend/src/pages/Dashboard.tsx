import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardBody, CardHeader, Chip, Divider, Spinner, Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@heroui/react';
import DashboardLayout from '../components/DashboardLayout';
import { Package, DollarSign, ShoppingCart, AlertTriangle, TrendingUp } from 'lucide-react';
import { useDashboard } from '../hooks';

export default function Dashboard() {
  const { user } = useAuth();
  const { statistics, loading, error, fetchStatistics, fetchRecentSales, fetchLowStockProducts } = useDashboard();
  const [recentSales, setRecentSales] = useState<any[]>([]);
  const [lowStockProducts, setLowStockProducts] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      await fetchStatistics();
      const sales = await fetchRecentSales(5);
      const products = await fetchLowStockProducts(5);
      setRecentSales(sales);
      setLowStockProducts(products);
    };
    loadData();
  }, [fetchStatistics, fetchRecentSales, fetchLowStockProducts]);

  const stats = [
    {
      label: 'Total Products',
      value: statistics?.total_products || 0,
      icon: Package,
      color: 'primary' as const
    },
    {
      label: 'Low Stock Items',
      value: statistics?.low_stock_products || 0,
      icon: AlertTriangle,
      color: 'warning' as const
    },
    {
      label: 'Sales Today',
      value: statistics?.total_sales_today || 0,
      icon: ShoppingCart,
      color: 'success' as const
    },
    {
      label: 'Revenue Today',
      value: `$${parseFloat(statistics?.revenue_today || '0').toFixed(2)}`,
      icon: DollarSign,
      color: 'secondary' as const
    },
  ];

  if (loading && !statistics) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-96">
          <Spinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-blue-100 text-lg">
            Here's your inventory and sales overview
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-blue-600" strokeWidth={2} />
                    </div>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-lg">
            <CardHeader className="pb-3 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <ShoppingCart className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Recent Sales</h2>
                  <p className="text-sm text-gray-500">Latest transactions</p>
                </div>
              </div>
            </CardHeader>
            <Divider />
            <CardBody className="px-6 py-6">
              <div className="space-y-3">
                {recentSales.length === 0 ? (
                  <p className="text-center text-gray-400 py-4">No recent sales</p>
                ) : (
                  recentSales.map((sale) => (
                    <div key={sale.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-semibold">{sale.sale_number}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(sale.created_at).toLocaleString()}
                        </p>
                      </div>
                      <Chip color="success" variant="flat" size="sm">
                        ${parseFloat(sale.total).toFixed(2)}
                      </Chip>
                    </div>
                  ))
                )}
              </div>
            </CardBody>
          </Card>

          <Card className="shadow-lg">
            <CardHeader className="pb-3 px-6 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-linear-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-lg">
                  <AlertTriangle className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Low Stock Alert</h2>
                  <p className="text-sm text-gray-500">Products running low</p>
                </div>
              </div>
            </CardHeader>
            <Divider />
            <CardBody className="px-6 py-6">
              <div className="space-y-3">
                {lowStockProducts.length === 0 ? (
                  <p className="text-center text-gray-400 py-4">All products in stock</p>
                ) : (
                  lowStockProducts.map((product) => (
                    <div key={product.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-semibold">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.sku}</p>
                      </div>
                      <Chip color="warning" variant="flat" size="sm">
                        {product.current_stock} left
                      </Chip>
                    </div>
                  ))
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
