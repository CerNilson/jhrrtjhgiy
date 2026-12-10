import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, X, Plus, Minus, Trash2,
  Coffee, MapPin, Award, Star, Filter, ChevronDown,
  Package, Check, ArrowRight, Menu, XCircle
} from 'lucide-react';

// ==================== TYPES ====================
interface Product {
  id: number;
  name: string;
  origin: string;
  category: string;
  price: number;
  weight: string;
  roast: string;
  rating: number;
  description: string;
  notes: string[];
  image: string;
  badge?: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

// ==================== DATA ====================
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Эфиопия Иргачеффе',
    origin: 'Эфиопия',
    category: 'Моносортовой',
    price: 1290,
    weight: '250г',
    roast: 'Светлая',
    rating: 4.9,
    description: 'Изысканный кофе из региона Иргачеффе с яркими цветочными нотами и цитрусовой кислинкой. Выращен на высоте 1900-2200м над уровнем моря, обработан мытым способом. Один из самых узнаваемых и ценимых сортов specialty-кофе в мире.',
    notes: ['Жасмин', 'Бергамот', 'Лимон', 'Мёд'],
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
    badge: 'Бестселлер'
  },
  {
    id: 2,
    name: 'Колумбия Супремо',
    origin: 'Колумбия',
    category: 'Моносортовой',
    price: 990,
    weight: '250г',
    roast: 'Средняя',
    rating: 4.7,
    description: 'Классический колумбийский кофе с богатым, сбалансированным вкусом. Выращен в регионе Уила на высоте 1500-1800м. Идеальная основа для любого способа заваривания — от эспрессо до воронки.',
    notes: ['Карамель', 'Орех', 'Какао', 'Яблоко'],
    image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=400&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Тёмный Эспрессо Бленд',
    origin: 'Бразилия / Эфиопия',
    category: 'Бленд',
    price: 890,
    weight: '250г',
    roast: 'Тёмная',
    rating: 4.6,
    description: 'Авторская смесь из бразильских и эфиопских зёрен, созданная для идеального эспрессо. Плотное тело, шоколадный финиш и лёгкая фруктовая сладость. Отлично раскрывается с молоком.',
    notes: ['Тёмный шоколад', 'Вишня', 'Миндаль', 'Табак'],
    image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=400&h=400&fit=crop',
    badge: 'Новинка'
  },
  {
    id: 4,
    name: 'Кения АА',
    origin: 'Кения',
    category: 'Моносортовой',
    price: 1490,
    weight: '250г',
    roast: 'Светлая',
    rating: 4.8,
    description: 'Премиальный кенийский кофе категории AA (крупнейшие зёрна). Выращен на плодородных вулканических почвах региона Ньери на высоте 1800м. Яркий, комплексный вкус с выраженной кислотностью.',
    notes: ['Чёрная смородина', 'Грейпфрут', 'Томат', 'Тростник'],
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=400&h=400&fit=crop',
    badge: 'Премиум'
  },
  {
    id: 5,
    name: 'Мокко Ява Бленд',
    origin: 'Йемен / Индонезия',
    category: 'Бленд',
    price: 1190,
    weight: '250г',
    roast: 'Средняя',
    rating: 4.5,
    description: 'Легендарная смесь, восходящая к первым торговым путям кофе. Сочетание йеменских зёрен с пряным характером и индонезийских с глубоким, землистым телом. Уникальный, незабываемый вкус.',
    notes: ['Специи', 'Вино', 'Тёмный шоколад', 'Земля'],
    image: 'https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=400&h=400&fit=crop'
  },
  {
    id: 6,
    name: 'Гватемала Антигуа',
    origin: 'Гватемала',
    category: 'Моносортовой',
    price: 1090,
    weight: '250г',
    roast: 'Средняя',
    rating: 4.7,
    description: 'Кофе из знаменитого региона Антигуа, окружённого тремя вулканами. Выращен на высоте 1500-1700м. Бархатистое тело с элегантной кислотностью и сложным сладким послевкусием.',
    notes: ['Какао', 'Апельсин', 'Дымка', 'Карамель'],
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=400&h=400&fit=crop'
  }
];

const CATEGORIES = ['Все', 'Моносортовой', 'Бленд'];
const ROAST_LEVELS = ['Все', 'Светлая', 'Средняя', 'Тёмная'];

// ==================== COMPONENTS ====================

// Star Rating Component
const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={14}
        className={star <= Math.round(rating) ? 'fill-gold text-gold' : 'text-coffee-200'}
      />
    ))}
    <span className="text-sm text-coffee-500 ml-1">{rating}</span>
  </div>
);

// Product Card Component
const ProductCard: React.FC<{
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}> = ({ product, onAddToCart, onViewDetails }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 20 }}
    transition={{ duration: 0.3 }}
    className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-coffee-100/50"
  >
    <div className="relative overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
      />
      {product.badge && (
        <span className="absolute top-3 left-3 bg-coffee-700 text-cream text-xs px-3 py-1 rounded-full font-medium tracking-wide">
          {product.badge}
        </span>
      )}
      <button
        onClick={() => onViewDetails(product)}
        className="absolute inset-0 bg-coffee-900/0 group-hover:bg-coffee-900/20 transition-colors duration-300 flex items-center justify-center"
      >
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-coffee-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
          Подробнее
        </span>
      </button>
    </div>
    <div className="p-5">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-semibold text-coffee-800 leading-tight">{product.name}</h3>
        <span className="text-xs text-coffee-400 bg-coffee-50 px-2 py-1 rounded-full whitespace-nowrap ml-2">
          {product.weight}
        </span>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <MapPin size={12} className="text-coffee-400" />
        <span className="text-sm text-coffee-500">{product.origin}</span>
        <span className="text-coffee-200">•</span>
        <span className="text-sm text-coffee-500">{product.roast} обжарка</span>
      </div>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {product.notes.slice(0, 3).map((note) => (
          <span key={note} className="text-xs bg-coffee-50 text-coffee-600 px-2 py-0.5 rounded-full">
            {note}
          </span>
        ))}
      </div>
      <StarRating rating={product.rating} />
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-coffee-100">
        <span className="text-2xl font-bold text-coffee-800">
          {product.price} <span className="text-sm font-normal text-coffee-400">₽</span>
        </span>
        <button
          onClick={() => onAddToCart(product)}
          className="flex items-center gap-2 bg-coffee-700 hover:bg-coffee-800 text-cream px-4 py-2.5 rounded-xl transition-colors duration-200 text-sm font-medium"
        >
          <ShoppingCart size={16} />
          В корзину
        </button>
      </div>
    </div>
  </motion.div>
);

// Product Detail Modal
const ProductDetailModal: React.FC<{
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}> = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-coffee-900/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 sm:h-80 object-cover rounded-t-3xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            >
              <X size={20} className="text-coffee-700" />
            </button>
            {product.badge && (
              <span className="absolute top-4 left-4 bg-coffee-700 text-cream text-sm px-4 py-1.5 rounded-full font-medium">
                {product.badge}
              </span>
            )}
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-coffee-800 mb-1">{product.name}</h2>
                <div className="flex items-center gap-2 text-coffee-500">
                  <MapPin size={14} />
                  <span>{product.origin}</span>
                </div>
              </div>
              <span className="text-3xl font-bold text-coffee-700">{product.price} ₽</span>
            </div>

            <StarRating rating={product.rating} />

            <div className="grid grid-cols-3 gap-3 my-6">
              <div className="bg-coffee-50 rounded-xl p-3 text-center">
                <Coffee size={18} className="mx-auto text-coffee-500 mb-1" />
                <p className="text-xs text-coffee-400">Обжарка</p>
                <p className="text-sm font-semibold text-coffee-700">{product.roast}</p>
              </div>
              <div className="bg-coffee-50 rounded-xl p-3 text-center">
                <Package size={18} className="mx-auto text-coffee-500 mb-1" />
                <p className="text-xs text-coffee-400">Вес</p>
                <p className="text-sm font-semibold text-coffee-700">{product.weight}</p>
              </div>
              <div className="bg-coffee-50 rounded-xl p-3 text-center">
                <Award size={18} className="mx-auto text-coffee-500 mb-1" />
                <p className="text-xs text-coffee-400">Категория</p>
                <p className="text-sm font-semibold text-coffee-700">{product.category}</p>
              </div>
            </div>

            <p className="text-coffee-600 leading-relaxed mb-6">{product.description}</p>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-coffee-700 mb-2 uppercase tracking-wide">Вкусовые ноты</h4>
              <div className="flex flex-wrap gap-2">
                {product.notes.map((note) => (
                  <span key={note} className="bg-gold-light/40 text-coffee-700 px-3 py-1.5 rounded-full text-sm font-medium border border-gold/30">
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full bg-coffee-700 hover:bg-coffee-800 text-cream py-4 rounded-xl transition-colors duration-200 text-lg font-semibold flex items-center justify-center gap-3"
            >
              <ShoppingCart size={20} />
              Добавить в корзину — {product.price} ₽
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Cart Sidebar
const CartSidebar: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onCheckout: () => void;
}> = ({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-coffee-900/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-coffee-100">
              <div>
                <h2 className="text-xl font-bold text-coffee-800">Корзина</h2>
                <p className="text-sm text-coffee-400">{totalItems} {totalItems === 1 ? 'товар' : totalItems < 5 ? 'товара' : 'товаров'}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-coffee-50 rounded-full transition-colors"
              >
                <X size={24} className="text-coffee-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingCart size={64} className="text-coffee-200 mb-4" />
                  <p className="text-coffee-400 text-lg">Корзина пуста</p>
                  <p className="text-coffee-300 text-sm mt-1">Добавьте любимый кофе</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 bg-coffee-50/50 rounded-xl p-3"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-coffee-800 truncate">{item.product.name}</h4>
                      <p className="text-xs text-coffee-400 mt-0.5">{item.product.weight} • {item.product.roast}</p>
                      <p className="text-sm font-bold text-coffee-700 mt-1">{item.product.price * item.quantity} ₽</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-white rounded-lg border border-coffee-200">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-coffee-50 rounded-l-lg transition-colors"
                          >
                            <Minus size={14} className="text-coffee-600" />
                          </button>
                          <span className="text-sm font-semibold text-coffee-800 w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-coffee-50 rounded-r-lg transition-colors"
                          >
                            <Plus size={14} className="text-coffee-600" />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1.5 text-coffee-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-coffee-100 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-coffee-500">Доставка</span>
                  <span className="text-sm text-coffee-600 font-medium">Бесплатно от 2000 ₽</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-coffee-800">Итого</span>
                  <span className="text-2xl font-bold text-coffee-700">{total} ₽</span>
                </div>
                <button
                  onClick={onCheckout}
                  className="w-full bg-coffee-700 hover:bg-coffee-800 text-cream py-4 rounded-xl transition-colors duration-200 font-semibold text-lg flex items-center justify-center gap-2"
                >
                  Оформить заказ
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Checkout Modal
const CheckoutModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onComplete: () => void;
}> = ({ isOpen, onClose, total, onComplete }) => {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  const handleClose = () => {
    setStep('form');
    setFormData({ name: '', email: '', phone: '', address: '' });
    onClose();
  };

  const handleComplete = () => {
    onComplete();
    handleClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-coffee-900/60 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {step === 'form' && (
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-coffee-800">Оформление заказа</h2>
                  <button onClick={handleClose} className="p-2 hover:bg-coffee-50 rounded-full">
                    <X size={20} className="text-coffee-600" />
                  </button>
                </div>
                <div className="bg-coffee-50 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-coffee-600">К оплате:</span>
                    <span className="text-2xl font-bold text-coffee-700">{total} ₽</span>
                  </div>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-coffee-700 mb-1">Имя</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all bg-white"
                      placeholder="Ваше имя"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-coffee-700 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all bg-white"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-coffee-700 mb-1">Телефон</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all bg-white"
                      placeholder="+7 (999) 123-45-67"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-coffee-700 mb-1">Адрес доставки</label>
                    <textarea
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-200 outline-none transition-all bg-white resize-none"
                      rows={3}
                      placeholder="Город, улица, дом, квартира"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-coffee-700 hover:bg-coffee-800 text-cream py-4 rounded-xl transition-colors duration-200 font-semibold text-lg flex items-center justify-center gap-2 mt-6"
                  >
                    Подтвердить заказ
                    <Check size={20} />
                  </button>
                </form>
              </div>
            )}

            {step === 'processing' && (
              <div className="p-12 flex flex-col items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="w-16 h-16 border-4 border-coffee-200 border-t-coffee-700 rounded-full mb-6"
                />
                <p className="text-coffee-600 text-lg">Обработка заказа...</p>
              </div>
            )}

            {step === 'success' && (
              <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6"
                >
                  <Check size={40} className="text-green-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-coffee-800 mb-2">Заказ оформлен!</h3>
                <p className="text-coffee-500 mb-6">
                  Спасибо за ваш заказ. Мы отправим подтверждение на вашу почту.
                </p>
                <p className="text-sm text-coffee-400 mb-8">
                  Номер заказа: #{Math.floor(Math.random() * 90000) + 10000}
                </p>
                <button
                  onClick={handleComplete}
                  className="bg-coffee-700 hover:bg-coffee-800 text-cream px-8 py-3 rounded-xl transition-colors duration-200 font-semibold"
                >
                  Продолжить покупки
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ==================== MAIN APP ====================
export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [selectedRoast, setSelectedRoast] = useState('Все');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.notes.some((note) => note.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory;
      const matchesRoast = selectedRoast === 'Все' || product.roast === selectedRoast;
      return matchesSearch && matchesCategory && matchesRoast;
    });
  }, [searchQuery, selectedCategory, selectedRoast]);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const cartItemCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const addToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  }, []);

  const removeItem = useCallback((productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutComplete = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-coffee-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Coffee className="text-coffee-700" size={28} />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-coffee-800 leading-none">AROMA</h1>
                <p className="text-[10px] sm:text-xs text-coffee-400 tracking-[0.2em] uppercase">Specialty Coffee</p>
              </div>
            </div>

            {/* Desktop Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-400" />
                <input
                  type="text"
                  placeholder="Поиск по названию, стране или вкусу..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-100 outline-none transition-all bg-coffee-50/50 text-coffee-700 placeholder:text-coffee-300"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-coffee-100 rounded-full"
                  >
                    <XCircle size={16} className="text-coffee-400" />
                  </button>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 hover:bg-coffee-50 rounded-xl transition-colors"
              >
                <ShoppingCart size={22} className="text-coffee-700" />
                {cartItemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-coffee-700 text-cream text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 hover:bg-coffee-50 rounded-xl transition-colors"
              >
                <Menu size={22} className="text-coffee-700" />
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden pb-4"
            >
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-400" />
                <input
                  type="text"
                  placeholder="Поиск по названию, стране или вкусу..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-coffee-200 focus:border-coffee-500 focus:ring-2 focus:ring-coffee-100 outline-none transition-all bg-coffee-50/50 text-coffee-700 placeholder:text-coffee-300"
                />
              </div>
            </motion.div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-coffee-800 via-coffee-700 to-coffee-900">
          <img
            src="https://images.qwenlm.ai/generated-images/f8d7c500-2a5b-4ef5-8acd-ee2deee51f48/_result.png"
            alt=""
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-cream mb-4 leading-tight">
              Specialty Coffee<br />
              <span className="text-gold-light">для истинных ценителей</span>
            </h2>
            <p className="text-coffee-200 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
              Отборные зёрна с лучших плантаций мира, обжаренные с заботой о каждой детали
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-cream/80 text-sm">
              <div className="flex items-center gap-2">
                <Award size={18} className="text-gold" />
                <span>Оценка SCA 85+</span>
              </div>
              <div className="flex items-center gap-2">
                <Package size={18} className="text-gold" />
                <span>Свежая обжарка</span>
              </div>
              <div className="flex items-center gap-2">
                <Coffee size={18} className="text-gold" />
                <span>Прямые поставки</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-coffee-800">
              Наш кофе
              <span className="text-sm font-normal text-coffee-400 ml-2">({filteredProducts.length})</span>
            </h3>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-coffee-600 hover:text-coffee-800 transition-colors text-sm font-medium"
            >
              <Filter size={16} />
              Фильтры
              <ChevronDown size={14} className={`transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="bg-coffee-50/70 rounded-2xl p-4 sm:p-6 space-y-4">
                  <div>
                    <label className="text-sm font-medium text-coffee-600 mb-2 block">Категория</label>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            selectedCategory === cat
                              ? 'bg-coffee-700 text-cream shadow-md'
                              : 'bg-white text-coffee-600 hover:bg-coffee-100 border border-coffee-200'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-coffee-600 mb-2 block">Обжарка</label>
                    <div className="flex flex-wrap gap-2">
                      {ROAST_LEVELS.map((roast) => (
                        <button
                          key={roast}
                          onClick={() => setSelectedRoast(roast)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            selectedRoast === roast
                              ? 'bg-coffee-700 text-cream shadow-md'
                              : 'bg-white text-coffee-600 hover:bg-coffee-100 border border-coffee-200'
                          }`}
                        >
                          {roast}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Search size={48} className="mx-auto text-coffee-200 mb-4" />
            <p className="text-coffee-500 text-lg">Ничего не найдено</p>
            <p className="text-coffee-300 text-sm mt-1">Попробуйте изменить параметры поиска</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Все');
                setSelectedRoast('Все');
              }}
              className="mt-4 text-coffee-600 hover:text-coffee-800 underline text-sm font-medium"
            >
              Сбросить фильтры
            </button>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-coffee-800 text-coffee-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Coffee size={24} className="text-gold" />
                <span className="text-xl font-bold text-cream">AROMA</span>
              </div>
              <p className="text-sm text-coffee-300 leading-relaxed">
                Мы отбираем лучшие зёрна со всего мира и обжариваем их с любовью к каждой детали.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-cream mb-3">Навигация</h4>
              <ul className="space-y-2 text-sm text-coffee-300">
                <li><button className="hover:text-gold transition-colors">Каталог</button></li>
                <li><button className="hover:text-gold transition-colors">О нас</button></li>
                <li><button className="hover:text-gold transition-colors">Доставка</button></li>
                <li><button className="hover:text-gold transition-colors">Контакты</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cream mb-3">Информация</h4>
              <ul className="space-y-2 text-sm text-coffee-300">
                <li><button className="hover:text-gold transition-colors">Возврат</button></li>
                <li><button className="hover:text-gold transition-colors">FAQ</button></li>
                <li><button className="hover:text-gold transition-colors">Блог о кофе</button></li>
                <li><button className="hover:text-gold transition-colors">Оптовые заказы</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-cream mb-3">Контакты</h4>
              <ul className="space-y-2 text-sm text-coffee-300">
                <li>hello@aroma-coffee.ru</li>
                <li>+7 (495) 123-45-67</li>
                <li>Москва, ул. Кофейная, 42</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-coffee-700 mt-8 pt-8 text-center text-sm text-coffee-400">
            © 2026 AROMA Specialty Coffee. Все права защищены.
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={cartTotal}
        onComplete={handleCheckoutComplete}
      />
    </div>
  );
}
