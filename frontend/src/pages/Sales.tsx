import { useEffect, useState } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Divider,
} from '@heroui/react';
import { ShoppingCart, Search, Trash2 } from 'lucide-react';
import { useProducts, useCart, useSales } from '../hooks';
import type { Product, CreateSaleData } from '../types';
import DashboardLayout from '../components/DashboardLayout';

export default function Sales() {
  const { products, fetchProducts } = useProducts();
  const { items, addItem, removeItem, updateQuantity, clearCart, subtotal, itemCount, calculateTotal } = useCart();
  const { createSale, loading } = useSales();
  const [searchQuery, setSearchQuery] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash');
  const [amountPaid, setAmountPaid] = useState('');

  useEffect(() => {
    fetchProducts({ is_active: true });
  }, [fetchProducts]);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.barcode?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddToCart = (product: Product) => {
    addItem(product, 1);
  };

  const handleCompleteSale = async () => {
    if (items.length === 0) return;

    const saleData: CreateSaleData = {
      payment_method: paymentMethod,
      amount_paid: parseFloat(amountPaid) || subtotal,
      items: items.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
      })),
    };

    const result = await createSale(saleData);
    if (result) {
      clearCart();
      setAmountPaid('');
      alert(`Sale completed! Sale Number: ${result.sale_number}`);
    }
  };

  const total = calculateTotal();
  const change = parseFloat(amountPaid) - total;

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Point of Sale</h1>
        <p className="text-default-500 mt-1">Process sales transactions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <Search size={20} />
              <span className="ml-2 font-semibold">Product Search</span>
            </CardHeader>
            <CardBody>
              <Input
                placeholder="Search by name, SKU, or barcode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                startContent={<Search size={18} />}
                className="mb-4"
              />

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    isPressable
                    onPress={() => handleAddToCart(product)}
                    className="hover:bg-default-100"
                  >
                    <CardBody className="p-3">
                      <p className="font-semibold text-sm">{product.name}</p>
                      <p className="text-xs text-default-500">{product.sku}</p>
                      <p className="text-sm font-bold text-primary mt-1">
                        ${parseFloat(product.selling_price).toFixed(2)}
                      </p>
                      <p className="text-xs text-default-400">
                        Stock: {product.current_stock}
                      </p>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <ShoppingCart size={20} />
              <span className="ml-2 font-semibold">Cart ({itemCount} items)</span>
            </CardHeader>
            <CardBody>
              <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                {items.length === 0 ? (
                  <p className="text-center text-default-400 py-8">Cart is empty</p>
                ) : (
                  items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-2 p-2 bg-default-50 rounded">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.product.name}</p>
                        <p className="text-xs text-default-500">
                          ${parseFloat(item.product.selling_price).toFixed(2)} x {item.quantity}
                        </p>
                      </div>
                      <Input
                        type="number"
                        value={item.quantity.toString()}
                        onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 0)}
                        className="w-16"
                        size="sm"
                        min="1"
                      />
                      <Button
                        isIconOnly
                        size="sm"
                        color="danger"
                        variant="light"
                        onPress={() => removeItem(item.product.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  ))
                )}
              </div>

              <Divider className="my-4" />

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    color={paymentMethod === 'cash' ? 'primary' : 'default'}
                    onPress={() => setPaymentMethod('cash')}
                    className="flex-1"
                  >
                    Cash
                  </Button>
                  <Button
                    size="sm"
                    color={paymentMethod === 'card' ? 'primary' : 'default'}
                    onPress={() => setPaymentMethod('card')}
                    className="flex-1"
                  >
                    Card
                  </Button>
                  <Button
                    size="sm"
                    color={paymentMethod === 'transfer' ? 'primary' : 'default'}
                    onPress={() => setPaymentMethod('transfer')}
                    className="flex-1"
                  >
                    Transfer
                  </Button>
                </div>

                <Input
                  label="Amount Paid"
                  type="number"
                  step="0.01"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  startContent={<span className="text-default-400">$</span>}
                />

                {amountPaid && parseFloat(amountPaid) >= total && (
                  <div className="p-2 bg-success-50 rounded">
                    <p className="text-sm">
                      <span className="font-semibold">Change:</span> ${change.toFixed(2)}
                    </p>
                  </div>
                )}

                <Button
                  color="primary"
                  size="lg"
                  className="w-full"
                  onPress={handleCompleteSale}
                  isLoading={loading}
                  isDisabled={items.length === 0 || !amountPaid || parseFloat(amountPaid) < total}
                >
                  Complete Sale
                </Button>

                <Button
                  variant="light"
                  size="sm"
                  className="w-full"
                  onPress={clearCart}
                  isDisabled={items.length === 0}
                >
                  Clear Cart
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

