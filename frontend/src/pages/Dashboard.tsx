import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardBody, CardHeader, Chip, Divider, Spinner } from '@heroui/react';
import DashboardLayout from '../components/DashboardLayout';
import { Package, DollarSign, ShoppingCart, AlertTriangle, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useDashboard } from '../hooks';

export default function Dashboard() {
  const { user } = useAuth();
  const { statistics, loading, fetchStatistics, fetchRecentSales, fetchLowStockProducts } = useDashboard();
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
      bgColor: 'bg-blue-500',
      lightBg: 'bg-blue-50',
      textColor: 'text-blue-600',
      trend: '+12%',
      trendUp: true
    },
    {
      label: 'Revenue Today',
      value: `₱${parseFloat(statistics?.revenue_today || '0').toFixed(2)}`,
      icon: DollarSign,
      bgColor: 'bg-emerald-500',
      lightBg: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      trend: '+8%',
      trendUp: true
    },
    {
      label: 'Sales Today',
      value: statistics?.total_sales_today || 0,
      icon: ShoppingCart,
      bgColor: 'bg-violet-500',
      lightBg: 'bg-violet-50',
      textColor: 'text-violet-600',
      trend: '+5%',
      trendUp: true
    },
    {
      label: 'Low Stock Items',
      value: statistics?.low_stock_products || 0,
      icon: AlertTriangle,
      bgColor: 'bg-amber-500',
      lightBg: 'bg-amber-50',
      textColor: 'text-amber-600',
      trend: '-3%',
      trendUp: false
    },
  ];

  if (loading && !statistics) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-96">
          <Spinner size="lg" color="primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-2xl p-8 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-blue-100 text-base md:text-lg">
                Here's what's happening with your business today
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">Live Updates</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            const TrendIcon = stat.trendUp ? ArrowUpRight : ArrowDownRight;
            return (
              <Card key={index} className="border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200">
                <CardBody className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${stat.lightBg} flex items-center justify-center`}>
                      <IconComponent className={`w-6 h-6 ${stat.textColor}`} strokeWidth={2} />
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-md ${stat.trendUp ? 'bg-emerald-50' : 'bg-red-50'}`}>
                      <TrendIcon className={`w-3 h-3 ${stat.trendUp ? 'text-emerald-600' : 'text-red-600'}`} />
                      <span className={`text-xs font-medium ${stat.trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
                        {stat.trend}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>

        {/* Recent Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Sales */}
          <Card className="border border-slate-200 shadow-sm">
            <CardHeader className="pb-3 px-6 pt-6">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">Recent Sales</h2>
                    <p className="text-xs text-slate-500">Latest transactions</p>
                  </div>
                </div>
                <Chip size="sm" variant="flat" color="primary">
                  {recentSales.length} sales
                </Chip>
              </div>
            </CardHeader>
            <Divider className="bg-slate-200" />
            <CardBody className="px-6 py-4">
              <div className="space-y-2">
                {recentSales.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                    <p className="text-slate-400 text-sm">No recent sales</p>
                  </div>
                ) : (
                  recentSales.map((sale) => (
                    <div key={sale.id} className="flex justify-between items-center p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">{sale.sale_number}</p>
                        <p className="text-xs text-slate-500">
                          {new Date(sale.created_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-emerald-600">
                          ₱{parseFloat(sale.total).toFixed(2)}
                        </p>
                        <p className="text-xs text-slate-500">{sale.payment_method}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardBody>
          </Card>

          {/* Low Stock Alert */}
          <Card className="border border-slate-200 shadow-sm">
            <CardHeader className="pb-3 px-6 pt-6">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">Low Stock Alert</h2>
                    <p className="text-xs text-slate-500">Products running low</p>
                  </div>
                </div>
                <Chip size="sm" variant="flat" color="warning">
                  {lowStockProducts.length} items
                </Chip>
              </div>
            </CardHeader>
            <Divider className="bg-slate-200" />
            <CardBody className="px-6 py-4">
              <div className="space-y-2">
                {lowStockProducts.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                    <p className="text-slate-400 text-sm">All products in stock</p>
                  </div>
                ) : (
                  lowStockProducts.map((product) => (
                    <div key={product.id} className="flex justify-between items-center p-3 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors border border-amber-200">
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">{product.name}</p>
                        <p className="text-xs text-slate-500">{product.sku}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Chip size="sm" color="warning" variant="flat">
                          {product.current_stock} left
                        </Chip>
                      </div>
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
