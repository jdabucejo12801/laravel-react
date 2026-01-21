import { useEffect, useState } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Spinner,
  Modal,
  ModalContent,
  useDisclosure,
  Select,
  SelectItem,
} from '@heroui/react';
import { Archive, Plus, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { useInventory, useProducts } from '../hooks';
import StockAdjustmentForm from '../components/inventory/StockAdjustmentForm';
import type { InventoryFilters } from '../types';
import DashboardLayout from '../components/DashboardLayout';

export default function Inventory() {
  const { logs, loading, error, fetchLogs } = useInventory();
  const { products, fetchProducts } = useProducts();
  const [filters, setFilters] = useState<InventoryFilters>({});
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    fetchLogs();
    fetchProducts();
  }, [fetchLogs, fetchProducts]);

  const handleFilterChange = (field: keyof InventoryFilters, value: string) => {
    const newFilters = { ...filters };
    if (value === 'all') {
      delete newFilters[field];
    } else {
      newFilters[field] = value as any;
    }
    setFilters(newFilters);
    fetchLogs(newFilters);
  };

  const handleSuccess = () => {
    onClose();
    fetchLogs(filters);
    fetchProducts();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'in':
        return <TrendingUp size={16} className="text-success" />;
      case 'out':
        return <TrendingDown size={16} className="text-danger" />;
      case 'adjustment':
        return <RefreshCw size={16} className="text-warning" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'in':
        return 'success';
      case 'out':
        return 'danger';
      case 'adjustment':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory Management</h1>
            <p className="text-default-500 mt-1">Track and manage stock movements</p>
          </div>
        <Button
          color="primary"
          startContent={<Plus size={20} />}
          onPress={onOpen}
        >
          Adjust Stock
        </Button>
      </div>

      <Card>
        <CardHeader className="flex gap-3">
          <Archive size={24} />
          <div className="flex flex-col flex-1">
            <p className="text-md font-semibold">Inventory Logs</p>
            <p className="text-small text-default-500">{logs.length} records</p>
          </div>
        </CardHeader>
        <CardBody>
          <div className="mb-4 flex gap-4">
            <Select
              label="Filter by Type"
              placeholder="All types"
              className="max-w-xs"
              onChange={(e) => handleFilterChange('type', e.target.value)}
            >
              <SelectItem key="all" value="all">All Types</SelectItem>
              <SelectItem key="in" value="in">Stock In</SelectItem>
              <SelectItem key="out" value="out">Stock Out</SelectItem>
              <SelectItem key="adjustment" value="adjustment">Adjustment</SelectItem>
            </Select>

            <Select
              label="Filter by Product"
              placeholder="All products"
              className="max-w-xs"
              onChange={(e) => handleFilterChange('product_id', e.target.value)}
            >
              <SelectItem key="all" value="all">All Products</SelectItem>
              {products.map((product) => (
                <SelectItem key={product.id.toString()} value={product.id.toString()}>
                  {product.name}
                </SelectItem>
              ))}
            </Select>
          </div>

          {loading ? (
            <div className="flex justify-center py-8">
              <Spinner size="lg" />
            </div>
          ) : error ? (
            <div className="text-center py-8 text-danger">{error}</div>
          ) : (
            <Table aria-label="Inventory logs table">
              <TableHeader>
                <TableColumn>DATE</TableColumn>
                <TableColumn>PRODUCT</TableColumn>
                <TableColumn>TYPE</TableColumn>
                <TableColumn>QUANTITY</TableColumn>
                <TableColumn>PREVIOUS STOCK</TableColumn>
                <TableColumn>NEW STOCK</TableColumn>
                <TableColumn>NOTES</TableColumn>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>
                      {new Date(log.created_at).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-medium">
                      {log.product?.name || `Product #${log.product_id}`}
                    </TableCell>
                    <TableCell>
                      <Chip
                        color={getTypeColor(log.type) as any}
                        size="sm"
                        startContent={getTypeIcon(log.type)}
                      >
                        {log.type.toUpperCase()}
                      </Chip>
                    </TableCell>
                    <TableCell>{log.quantity}</TableCell>
                    <TableCell>{log.previous_stock}</TableCell>
                    <TableCell>{log.new_stock}</TableCell>
                    <TableCell className="text-sm text-default-500">
                      {log.notes || '-'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardBody>
      </Card>

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalContent>
          <StockAdjustmentForm
            products={products}
            onSuccess={handleSuccess}
            onCancel={onClose}
          />
        </ModalContent>
      </Modal>
      </div>
    </DashboardLayout>
  );
}

