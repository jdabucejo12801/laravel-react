import { useState, useEffect } from 'react';
import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
} from '@heroui/react';
import { useProducts } from '../../hooks';
import type { Product, CreateProductData, UpdateProductData } from '../../types';

interface ProductFormProps {
  product?: Product | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSuccess, onCancel }: ProductFormProps) {
  const { createProduct, updateProduct, loading } = useProducts();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    sku: '',
    barcode: '',
    category: '',
    unit: 'pcs',
    cost_price: '',
    selling_price: '',
    min_stock_level: '10',
    initial_stock: '0',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description || '',
        sku: product.sku,
        barcode: product.barcode || '',
        category: product.category || '',
        unit: product.unit,
        cost_price: product.cost_price,
        selling_price: product.selling_price,
        min_stock_level: product.min_stock_level.toString(),
        initial_stock: '0',
      });
    }
  }, [product]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (product) {
      const updateData: UpdateProductData = {
        name: formData.name,
        description: formData.description || undefined,
        sku: formData.sku,
        barcode: formData.barcode || undefined,
        category: formData.category || undefined,
        unit: formData.unit,
        cost_price: parseFloat(formData.cost_price),
        selling_price: parseFloat(formData.selling_price),
        min_stock_level: parseInt(formData.min_stock_level),
      };
      const result = await updateProduct(product.id, updateData);
      if (result) onSuccess();
    } else {
      const createData: CreateProductData = {
        name: formData.name,
        description: formData.description || undefined,
        sku: formData.sku,
        barcode: formData.barcode || undefined,
        category: formData.category || undefined,
        unit: formData.unit,
        cost_price: parseFloat(formData.cost_price),
        selling_price: parseFloat(formData.selling_price),
        min_stock_level: parseInt(formData.min_stock_level),
        initial_stock: parseInt(formData.initial_stock),
      };
      const result = await createProduct(createData);
      if (result) onSuccess();
    }
  };

  return (
    <>
      <ModalHeader>{product ? 'Edit Product' : 'Create Product'}</ModalHeader>
      <ModalBody>
        <div className="space-y-4">
          <Input
            label="Product Name"
            placeholder="Enter product name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            isRequired
          />

          <Textarea
            label="Description"
            placeholder="Enter product description"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="SKU"
              placeholder="Enter SKU"
              value={formData.sku}
              onChange={(e) => handleChange('sku', e.target.value)}
              isRequired
            />

            <Input
              label="Barcode"
              placeholder="Enter barcode"
              value={formData.barcode}
              onChange={(e) => handleChange('barcode', e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Category"
              placeholder="Enter category"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
            />

            <Select
              label="Unit"
              selectedKeys={[formData.unit]}
              onChange={(e) => handleChange('unit', e.target.value)}
              isRequired
            >
              <SelectItem key="pcs" value="pcs">Pieces</SelectItem>
              <SelectItem key="box" value="box">Box</SelectItem>
              <SelectItem key="kg" value="kg">Kilogram</SelectItem>
              <SelectItem key="ltr" value="ltr">Liter</SelectItem>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Cost Price"
              placeholder="0.00"
              type="number"
              step="0.01"
              value={formData.cost_price}
              onChange={(e) => handleChange('cost_price', e.target.value)}
              startContent={<span className="text-default-400">$</span>}
              isRequired
            />

            <Input
              label="Selling Price"
              placeholder="0.00"
              type="number"
              step="0.01"
              value={formData.selling_price}
              onChange={(e) => handleChange('selling_price', e.target.value)}
              startContent={<span className="text-default-400">$</span>}
              isRequired
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Minimum Stock Level"
              placeholder="10"
              type="number"
              value={formData.min_stock_level}
              onChange={(e) => handleChange('min_stock_level', e.target.value)}
              isRequired
            />

            {!product && (
              <Input
                label="Initial Stock"
                placeholder="0"
                type="number"
                value={formData.initial_stock}
                onChange={(e) => handleChange('initial_stock', e.target.value)}
              />
            )}
          </div>
        </div>
      </ModalBody>
      <ModalFooter>
        <Button variant="light" onPress={onCancel}>
          Cancel
        </Button>
        <Button color="primary" onPress={handleSubmit} isLoading={loading}>
          {product ? 'Update' : 'Create'}
        </Button>
      </ModalFooter>
    </>
  );
}

