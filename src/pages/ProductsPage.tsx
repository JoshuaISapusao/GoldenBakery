import React, { useState } from 'react';
import { Bread } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { initialBreads } from '../data/initialData';
import { Plus, Edit2, Trash2, Package, X, Calculator, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../utils/analytics';
import { Ingredient } from '../types';

interface IngredientRow {
    name: string;
    quantity: number;
    unit: string;
}

interface ProductsPageProps {
    ingredientsList?: Ingredient[];
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ ingredientsList = [] }) => {
    const [products, setProducts] = useLocalStorage<Bread[]>('bakery_products', initialBreads);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Bread | null>(null);

    // Form state
    const [productName, setProductName] = useState('');
    const [category, setCategory] = useState('Bread');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [overheadCost, setOverheadCost] = useState('');
    const [profitMargin, setProfitMargin] = useState('');
    const [taxRate, setTaxRate] = useState('');
    const [description, setDescription] = useState('');
    const [dateMade, setDateMade] = useState('');
    const [expirationDate, setExpirationDate] = useState('');
    const [ingredients, setIngredients] = useState<IngredientRow[]>([
        { name: '', quantity: 0, unit: 'kg' }
    ]);

    const categories = ['All', 'Bread', 'Pastry', 'Cookie', 'Cake', 'Other'];
    const units = ['kg', 'g', 'L', 'ml', 'pcs'];

    const resetForm = () => {
        setProductName('');
        setCategory('Bread');
        setPrice('');
        setStock('');
        setOverheadCost('');
        setProfitMargin('');
        setTaxRate('');
        setDescription('');
        setDateMade('');
        setExpirationDate('');
        setIngredients([{ name: '', quantity: 0, unit: 'kg' }]);
        setEditingProduct(null);
    };

    const handleAddIngredient = () => {
        setIngredients([...ingredients, { name: '', quantity: 0, unit: 'kg' }]);
    };

    const handleRemoveIngredient = (index: number) => {
        if (ingredients.length > 1) {
            setIngredients(ingredients.filter((_, i) => i !== index));
        }
    };

    const handleIngredientChange = (index: number, field: keyof IngredientRow, value: string | number) => {
        const updated = [...ingredients];
        updated[index] = { ...updated[index], [field]: value };
        setIngredients(updated);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate
        if (!productName.trim() || !price || ingredients.some(i => !i.name.trim() || i.quantity <= 0)) {
            alert('Please fill in all required fields');
            return;
        }

        // Convert ingredients to recipe format
        const recipe: { [key: string]: number } = {};
        ingredients.forEach(ing => {
            if (ing.name.trim()) {
                recipe[ing.name] = ing.quantity;
            }
        });

        const newProduct: Bread = {
            id: editingProduct?.id || Date.now().toString(),
            name: productName,
            price: parseFloat(price),
            stock: parseInt(stock) || 0,
            overheadCost: parseFloat(overheadCost),
            targetMargin: parseFloat(profitMargin),
            taxRate: parseFloat(taxRate),
            recipe,
            category,
            description,
            dateMade,
            expirationDate,
        };

        if (editingProduct) {
            // Update existing
            setProducts(products.map(p => p.id === editingProduct.id ? newProduct : p));
        } else {
            // Add new
            setProducts([...products, newProduct]);
        }

        resetForm();
        setShowAddForm(false);
    };

    const handleEdit = (product: Bread) => {
        setEditingProduct(product);
        setProductName(product.name);
        setCategory(product.category || 'Bread');
        setPrice(product.price.toString());
        setStock(product.stock?.toString() || '0');
        setOverheadCost(product.overheadCost?.toString() || '');
        setProfitMargin(product.targetMargin?.toString() || '');
        setTaxRate(product.taxRate?.toString() || '');
        setDescription(product.description || '');
        setDateMade(product.dateMade || '');
        setExpirationDate(product.expirationDate || '');

        // Convert recipe to ingredient rows
        const ingredientRows = Object.entries(product.recipe).map(([name, quantity]) => ({
            name,
            quantity,
            unit: 'kg' // Default unit, you might want to store this in the recipe
        }));
        setIngredients(ingredientRows.length > 0 ? ingredientRows : [{ name: '', quantity: 0, unit: 'kg' }]);
        setShowAddForm(true);
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Products & Ingredients</h1>
                    <p className="text-gray-600">Manage your bakery products and their recipes</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setShowAddForm(true);
                    }}
                    className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-amber-700 transition-all shadow-md hover:shadow-lg"
                >
                    <Plus size={20} />
                    Add New Product
                </button>
            </div>

            {/* Add/Edit Form Modal */}
            {showAddForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="bg-white rounded-2xl max-w-2xl w-full my-8 shadow-2xl max-h-[90vh] overflow-y-auto">
                        {/* Form Header */}
                        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {editingProduct ? 'Edit Product' : 'Add New Product'}
                            </h2>
                            <button
                                onClick={() => {
                                    resetForm();
                                    setShowAddForm(false);
                                }}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <X size={24} className="text-gray-600" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            {/* Product Details */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-gray-800 text-lg">Product Details</h3>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Product Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={productName}
                                        onChange={(e) => setProductName(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="e.g., Pandesal"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Category <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        >
                                            {categories.map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Selling Price (₱) <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                            placeholder="0.00"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Quantity Produced <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            value={stock}
                                            onChange={(e) => setStock(e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                            placeholder="0"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="Brief description of the product"
                                        rows={3}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Date Made
                                        </label>
                                        <input
                                            type="date"
                                            value={dateMade}
                                            onChange={(e) => setDateMade(e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Expiration Date
                                        </label>
                                        <input
                                            type="date"
                                            value={expirationDate}
                                            onChange={(e) => setExpirationDate(e.target.value)}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Ingredients Section */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-gray-800 text-lg">Ingredients Used</h3>
                                    <button
                                        type="button"
                                        onClick={handleAddIngredient}
                                        className="flex items-center gap-1 px-3 py-1.5 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition-colors"
                                    >
                                        <Plus size={16} />
                                        Add Ingredient
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {ingredients.map((ingredient, index) => (
                                        <div key={index} className="flex gap-2 items-start">
                                            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
                                                <input
                                                    type="text"
                                                    value={ingredient.name}
                                                    onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                                                    placeholder="Ingredient name"
                                                    required
                                                />
                                                <input
                                                    type="number"
                                                    step="0.001"
                                                    value={ingredient.quantity || ''}
                                                    onChange={(e) => handleIngredientChange(index, 'quantity', parseFloat(e.target.value) || 0)}
                                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                                                    placeholder="Quantity"
                                                    required
                                                />
                                                <select
                                                    value={ingredient.unit}
                                                    onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
                                                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                                                >
                                                    {units.map(unit => (
                                                        <option key={unit} value={unit}>{unit}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveIngredient(index)}
                                                disabled={ingredients.length === 1}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                                <div className="flex items-center gap-2 mb-4">
                                    <Calculator className="text-blue-600" size={20} />
                                    <h3 className="font-bold text-gray-800">Smart Pricing Calculator</h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Total Ingredient Cost:</span>
                                        <span className="font-bold text-gray-800">
                                            {formatCurrency(ingredients.reduce((sum, row) => {
                                                const ingredient = ingredientsList.find(i => i.name === row.name);
                                                return sum + (row.quantity * (ingredient?.cost || 0));
                                            }, 0))}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">
                                                Overhead (₱)
                                            </label>
                                            <input
                                                type="number"
                                                step="0.01"
                                                value={overheadCost}
                                                onChange={(e) => setOverheadCost(e.target.value)}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
                                                placeholder="0.00"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">
                                                Margin (%)
                                            </label>
                                            <input
                                                type="number"
                                                step="1"
                                                value={profitMargin}
                                                onChange={(e) => setProfitMargin(e.target.value)}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
                                                placeholder="50"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-600 mb-1">
                                                Tax (%)
                                            </label>
                                            <input
                                                type="number"
                                                step="1"
                                                value={taxRate}
                                                onChange={(e) => setTaxRate(e.target.value)}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm"
                                                placeholder="12"
                                            />
                                        </div>
                                    </div>

                                    {/* Calculated Price */}
                                    <div className="flex items-center justify-between pt-3 border-t border-blue-200">
                                        <div>
                                            <p className="text-xs text-gray-500">Suggested Retail Price</p>
                                            <p className="text-xl font-bold text-blue-700">
                                                {formatCurrency((() => {
                                                    const ingredientCost = ingredients.reduce((sum, row) => {
                                                        const ingredient = ingredientsList.find(i => i.name === row.name);
                                                        return sum + (row.quantity * (ingredient?.cost || 0));
                                                    }, 0);
                                                    const overhead = parseFloat(overheadCost) || 0;
                                                    const margin = parseFloat(profitMargin) || 0;
                                                    const tax = parseFloat(taxRate) || 0;

                                                    const costWithOverhead = ingredientCost + overhead;
                                                    const priceWithMargin = costWithOverhead * (1 + margin / 100);
                                                    const finalPrice = priceWithMargin * (1 + tax / 100);

                                                    return finalPrice;
                                                })())}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const ingredientCost = ingredients.reduce((sum, row) => {
                                                    const ingredient = ingredientsList.find(i => i.name === row.name);
                                                    return sum + (row.quantity * (ingredient?.cost || 0));
                                                }, 0);
                                                const overhead = parseFloat(overheadCost) || 0;
                                                const margin = parseFloat(profitMargin) || 0;
                                                const tax = parseFloat(taxRate) || 0;

                                                const costWithOverhead = ingredientCost + overhead;
                                                const priceWithMargin = costWithOverhead * (1 + margin / 100);
                                                const finalPrice = priceWithMargin * (1 + tax / 100);

                                                setPrice(finalPrice.toFixed(2));
                                            }}
                                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors"
                                        >
                                            Apply Price <ArrowRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Form Actions */}
                            <div className="flex gap-3 pt-4 border-t border-gray-200">
                                <button
                                    type="button"
                                    onClick={() => {
                                        resetForm();
                                        setShowAddForm(false);
                                    }}
                                    className="flex-1 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-amber-700 transition-all shadow-md hover:shadow-lg"
                                >
                                    {editingProduct ? 'Update Product' : 'Add Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div >
            )}

            {/* Products List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-5">
                        {/* Product Header */}
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                                <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
                                {product.category && (
                                    <span className="inline-block mt-1 px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full">
                                        {product.category}
                                    </span>
                                )}
                            </div>
                            <div className="flex gap-1">
                                <button
                                    onClick={() => handleEdit(product)}
                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={() => handleDelete(product.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Price & Stock */}
                        <div className="flex justify-between items-center mb-3">
                            <p className="text-2xl font-bold text-orange-600">{formatCurrency(product.price)}</p>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${(product.stock || 0) > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                Stock: {product.stock || 0}
                            </span>
                        </div>

                        {/* Description */}
                        {product.description && (
                            <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                        )}

                        {/* Ingredients */}
                        <div className="border-t border-gray-200 pt-3">
                            <div className="flex items-center gap-2 mb-2">
                                <Package size={16} className="text-gray-600" />
                                <span className="text-sm font-semibold text-gray-700">Ingredients:</span>
                            </div>
                            <div className="space-y-1">
                                {Object.entries(product.recipe).map(([name, quantity]) => (
                                    <div key={name} className="flex justify-between text-sm">
                                        <span className="text-gray-600">{name}</span>
                                        <span className="font-medium text-gray-800">{quantity.toFixed(3)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {
                products.length === 0 && (
                    <div className="text-center py-12">
                        <Package className="mx-auto text-gray-300 mb-4" size={64} />
                        <p className="text-gray-500 text-lg">No products yet</p>
                        <p className="text-gray-400 text-sm mt-2">Click "Add New Product" to get started</p>
                    </div>
                )
            }
        </div >
    );
};
