import { useEffect, useState } from 'react';
import {
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Spinner,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from '@heroui/react';
import { Package, Search, Plus, MoreVertical, Edit, Trash2, AlertTriangle } from 'lucide-react';
import { useProducts } from '../hooks';
import type { Product } from '../types';
import ProductForm from '../components/products/ProductForm';
import DashboardLayout from '../components/DashboardLayout';

export default function Products() {
  const { products, loading, error, fetchProducts, deleteProduct } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  const { isOpen: isFormOpen, onOpen: onFormOpen, onClose: onFormClose } = useDisclosure();
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = () => {
    fetchProducts({ search: searchQuery });
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    onFormOpen();
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    onFormOpen();
  };

  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    onDeleteOpen();
  };

  const handleDeleteConfirm = async () => {
    if (productToDelete) {
      const success = await deleteProduct(productToDelete.id);
      if (success) {
        onDeleteClose();
        setProductToDelete(null);
      }
    }
  };

  const handleFormSuccess = () => {
    onFormClose();
    fetchProducts();
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-default-500 mt-1">Manage your product inventory</p>
        </div>
        <Button
          color="primary"
          startContent={<Plus size={20} />}
          onPress={handleCreate}
        >
          Add Product
        </Button>
      </div>

      <Card>
        <CardHeader className="flex gap-3">
          <Package size={24} />
          <div className="flex flex-col flex-1">
            <p className="text-md font-semibold">Product List</p>
            <p className="text-small text-default-500">{filteredProducts.length} products</p>
          </div>
        </CardHeader>
        <CardBody>
          <div className="mb-4">
            <Input
              placeholder="Search by name or SKU..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              startContent={<Search size={18} />}
              className="max-w-md"
            />
          </div>

          {loading ? (
            <div className="flex justify-center py-8">
              <Spinner size="lg" />
            </div>
          ) : error ? (
            <div className="text-center py-8 text-danger">{error}</div>
          ) : (
            <Table aria-label="Products table">
              <TableHeader>
                <TableColumn>SKU</TableColumn>
                <TableColumn>NAME</TableColumn>
                <TableColumn>CATEGORY</TableColumn>
                <TableColumn>STOCK</TableColumn>
                <TableColumn>COST PRICE</TableColumn>
                <TableColumn>SELLING PRICE</TableColumn>
                <TableColumn>STATUS</TableColumn>
                <TableColumn>ACTIONS</TableColumn>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.category || '-'}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span>{product.current_stock}</span>
                        {product.current_stock <= product.min_stock_level && (
                          <AlertTriangle size={16} className="text-warning" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>${parseFloat(product.cost_price).toFixed(2)}</TableCell>
                    <TableCell>${parseFloat(product.selling_price).toFixed(2)}</TableCell>
                    <TableCell>
                      <Chip color={product.is_active ? 'success' : 'default'} size="sm">
                        {product.is_active ? 'Active' : 'Inactive'}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Dropdown>
                        <DropdownTrigger>
                          <Button isIconOnly size="sm" variant="light">
                            <MoreVertical size={18} />
                          </Button>
                        </DropdownTrigger>
                        <DropdownMenu aria-label="Product actions">
                          <DropdownItem
                            key="edit"
                            startContent={<Edit size={16} />}
                            onPress={() => handleEdit(product)}
                          >
                            Edit
                          </DropdownItem>
                          <DropdownItem
                            key="delete"
                            className="text-danger"
                            color="danger"
                            startContent={<Trash2 size={16} />}
                            onPress={() => handleDeleteClick(product)}
                          >
                            Delete
                          </DropdownItem>
                        </DropdownMenu>
                      </Dropdown>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardBody>
      </Card>

      <Modal isOpen={isFormOpen} onClose={onFormClose} size="2xl">
        <ModalContent>
          <ProductForm
            product={selectedProduct}
            onSuccess={handleFormSuccess}
            onCancel={onFormClose}
          />
        </ModalContent>
      </Modal>

      <Modal isOpen={isDeleteOpen} onClose={onDeleteClose}>
        <ModalContent>
          <ModalHeader>Confirm Delete</ModalHeader>
          <ModalBody>
            <p>Are you sure you want to delete <strong>{productToDelete?.name}</strong>?</p>
            <p className="text-sm text-default-500 mt-2">This action cannot be undone.</p>
          </ModalBody>
          <ModalFooter>
            <Button variant="light" onPress={onDeleteClose}>
              Cancel
            </Button>
            <Button color="danger" onPress={handleDeleteConfirm}>
              Delete
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      </div>
    </DashboardLayout>
  );
}

