import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';

export default function Products() {
  const { hasPermission } = useAuth();
  const { products, editProduct, deleteProduct } = useProducts();
  const [editingId, setEditingId] = useState(null);
  const [editedName, setEditedName] = useState('');
  const [editedPrice, setEditedPrice] = useState('');

  const canEdit = hasPermission('edit_product') || hasPermission('edit_products');
  const canDelete = hasPermission('delete_product') || hasPermission('delete_products');

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditedName(product.name);
    setEditedPrice(String(product.price));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditedName('');
    setEditedPrice('');
  };

  const handleSave = (id) => {
    const price = Number(editedPrice);
    if (editedName.trim() === '' || Number.isNaN(price) || price < 0) {
      alert('Please provide a valid name and non-negative price.');
      return;
    }

    const result = editProduct(id, { name: editedName.trim(), price });
    if (!result.success) {
      alert(result.message);
    }
    setEditingId(null);
  };

  if (!hasPermission('view_product') && !hasPermission('view_products')) {
    return (
      <div className="min-h-screen bg-slate-100 py-10">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">Products</h2>
          <p className="text-red-500 text-center">You do not have permission to view products.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4 text-center">Products</h2>
        <p className="text-slate-500 text-center mb-6">Secure products area (protected route).</p>

        <div className="space-y-3">
          {products.length === 0 ? (
            <div className="text-center text-slate-600">No products available</div>
          ) : (
            products.map((product) => {
              const isEditing = editingId === product.id;
              return (
                <div
                  key={product.id}
                  className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 p-4 rounded-xl border border-slate-200 hover:shadow-sm transition"
                >
                  {isEditing ? (
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                      <input
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="border rounded px-3 py-2"
                      />
                      <input
                        value={editedPrice}
                        type="number"
                        onChange={(e) => setEditedPrice(e.target.value)}
                        className="border rounded px-3 py-2"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSave(product.id)}
                          className="bg-blue-600 text-white px-3 py-2 rounded"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="bg-gray-300 text-slate-700 px-3 py-2 rounded"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1">
                        <p className="font-medium text-slate-700">{product.name}</p>
                        <p className="font-semibold text-sky-600">${product.price}</p>
                      </div>
                      <div className="flex gap-2">
                        {canEdit && (
                          <button
                            onClick={() => startEdit(product)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded"
                          >
                            Edit
                          </button>
                        )}
                        {canDelete && (
                          <button
                            onClick={() => {
                              const result = deleteProduct(product.id);
                              if (!result.success) {
                                alert(result.message);
                              }
                            }}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

