import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ImagePlus, Loader2, PlusCircle } from 'lucide-react';
import { api, getErrorMessage } from '../../../lib/api';
import { useAuth } from '../../../context/AuthContext';

export const AddProductPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: '',
    storeName: user?.storeId?.name || '',
    description: '',
    image: '',
    price: '',
    discountPrice: '',
    unit: '1 kg',
    stock: '20',
    tags: '',
    isFeatured: false,
  });

  useEffect(() => {
    api
      .get('/categories')
      .then((res) => {
        const list = res.data?.data || [];
        setCategories(list);
        if (list.length > 0 && !form.category) {
          setForm((f) => ({ ...f, category: list[0].name }));
        }
      })
      .catch(() => {});
  }, []);

  const handleImageFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    setUploading(true);
    try {
      const { data } = await api.post('/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm((f) => ({ ...f, image: data.url }));
      toast.success('Product image uploaded!');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Image upload failed. You can also paste an image URL.'));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.image.trim()) {
      toast.error('Please upload a product image or paste an image URL.');
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post('/products', {
        ...form,
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
        stock: Number(form.stock),
      });
      toast.success(data?.message || 'Product added successfully!');
      navigate('/dashboard/my-store');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to add product.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Add New Product
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Publish a new grocery product to your assigned store catalog.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="gb-card p-6 space-y-5">
        {/* Image Upload */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="aspect-[4/3] rounded-2xl bg-brand-50 border-2 border-dashed border-brand-200 flex items-center justify-center overflow-hidden">
            {form.image ? (
              <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center text-brand-500 p-3">
                <ImagePlus className="w-8 h-8 mx-auto mb-1" />
                <p className="text-[11px] font-semibold">Image Preview</p>
              </div>
            )}
          </div>
          <div className="sm:col-span-2 space-y-3">
            <div>
              <label className="gb-label">Upload Product Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFile}
                disabled={uploading}
                className="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100"
              />
              {uploading && (
                <p className="text-xs text-brand-600 mt-1 flex items-center gap-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading image...
                </p>
              )}
            </div>
            <div>
              <label className="gb-label">Or Image URL</label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                placeholder="https://images.unsplash.com/..."
                className="gb-input"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="gb-label">Product Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="e.g., Fresh Organic Broccoli"
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Category *</label>
            <select
              required
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="gb-input"
            >
              {categories.map((c) => (
                <option key={c._id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="gb-label">Store Name</label>
            <input
              type="text"
              value={user?.storeId?.name || form.storeName}
              disabled
              className="gb-input bg-slate-50 text-slate-600 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="gb-label">Unit *</label>
            <input
              type="text"
              required
              value={form.unit}
              onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
              placeholder="e.g., 1 kg, 500 g, 1 L, 12 pcs"
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Regular Price (৳) *</label>
            <input
              type="number"
              required
              min="1"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              placeholder="150"
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Discounted Price (৳)</label>
            <input
              type="number"
              min="0"
              value={form.discountPrice}
              onChange={(e) => setForm((f) => ({ ...f, discountPrice: e.target.value }))}
              placeholder="Optional (must be lower than price)"
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Available Stock Quantity *</label>
            <input
              type="number"
              required
              min="0"
              value={form.stock}
              onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
              className="gb-input"
            />
          </div>
          <div>
            <label className="gb-label">Search Tags (comma separated)</label>
            <input
              type="text"
              value={form.tags}
              onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
              placeholder="organic, fresh, healthy"
              className="gb-input"
            />
          </div>
        </div>

        <div>
          <label className="gb-label">Product Description *</label>
          <textarea
            rows={4}
            required
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Describe freshness, origin, nutritional benefits, or usage ideas..."
            className="gb-input"
          />
        </div>

        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(e) => setForm((f) => ({ ...f, isFeatured: e.target.checked }))}
            className="w-4 h-4 accent-brand-700"
          />
          Highlight as Featured Product on Home Page
        </label>

        <button type="submit" disabled={submitting} className="gb-btn-primary w-full sm:w-auto px-8 py-3">
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Saving Product...
            </>
          ) : (
            <>
              <PlusCircle className="w-4 h-4" /> Add Product
            </>
          )}
        </button>
      </form>
    </div>
  );
};
