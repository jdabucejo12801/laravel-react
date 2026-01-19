import { useState } from 'react';
import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Select,
  SelectItem,
  Input,
  Textarea,
} from '@heroui/react';
import { useInventory } from '../../hooks';
import type { Product, StockAdjustmentData } from '../../types';

interface StockAdjustmentFormProps {
  products: Product[];
  onSuccess: () => void;
  onCancel: () => void;
}

export default function StockAdjustmentForm({ products, onSuccess, onCancel }: StockAdjustmentFormProps) {
  const { adjustStock, loading } = useInventory();
  const [formData, setFormData] = useState<{
    product_id: string;
    type: 'in' | 'out' | 'adjustment';
    quantity: string;
    new_stock: string;
    notes: string;
  }>({
    product_id: '',
    type: 'in',
    quantity: '',
    new_stock: '',
    notes: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.product_id) return;

    const adjustmentData: StockAdjustmentData = {
      type: formData.type,
      notes: formData.notes || undefined,
    };

    if (formData.type === 'adjustment') {
      adjustmentData.new_stock = parseInt(formData.new_stock);
    } else {
      adjustmentData.quantity = parseInt(formData.quantity);
    }

    const result = await adjustStock(parseInt(formData.product_id), adjustmentData);
    if (result) onSuccess();
  };

  const selectedProduct = products.find((p) => p.id.toString() === formData.product_id);

  return (
    <>
      <ModalHeader>Stock Adjustment</ModalHeader>
      <ModalBody>
        <div className="space-y-4">
          <Select
            label="Product"
            placeholder="Select a product"
            selectedKeys={formData.product_id ? [formData.product_id] : []}
            onChange={(e) => handleChange('product_id', e.target.value)}
            isRequired
          >
            {products.map((product) => (
              <SelectItem key={product.id.toString()} value={product.id.toString()}>
                {product.name} (Current: {product.current_stock})
              </SelectItem>
            ))}
          </Select>

          {selectedProduct && (
            <div className="p-3 bg-default-100 rounded-lg">
              <p className="text-sm">
                <span className="font-semibold">Current Stock:</span> {selectedProduct.current_stock} {selectedProduct.unit}
              </p>
            </div>
          )}

          <Select
            label="Adjustment Type"
            selectedKeys={[formData.type]}
            onChange={(e) => handleChange('type', e.target.value)}
            isRequired
          >
            <SelectItem key="in" value="in">Stock In (Add)</SelectItem>
            <SelectItem key="out" value="out">Stock Out (Remove)</SelectItem>
            <SelectItem key="adjustment" value="adjustment">Adjustment (Set New Value)</SelectItem>
          </Select>

          {formData.type === 'adjustment' ? (
            <Input
              label="New Stock Level"
              placeholder="Enter new stock level"
              type="number"
              value={formData.new_stock}
              onChange={(e) => handleChange('new_stock', e.target.value)}
              isRequired
            />
          ) : (
            <Input
              label="Quantity"
              placeholder="Enter quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) => handleChange('quantity', e.target.value)}
              isRequired
            />
          )}

          <Textarea
            label="Notes"
            placeholder="Enter notes (optional)"
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
          />
        </div>
      </ModalBody>
      <ModalFooter>
        <Button variant="light" onPress={onCancel}>
          Cancel
        </Button>
        <Button
          color="primary"
          onPress={handleSubmit}
          isLoading={loading}
          isDisabled={!formData.product_id || (formData.type === 'adjustment' ? !formData.new_stock : !formData.quantity)}
        >
          Adjust Stock
        </Button>
      </ModalFooter>
    </>
  );
}

