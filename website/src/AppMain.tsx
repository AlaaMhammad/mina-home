import { useState, useEffect } from 'react';
import { Home, Scissors, ClipboardList, User } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { ForgotPassword } from './components/ForgotPassword';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Settings } from './components/Settings';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

export type ServiceType = 'mens-tailoring' | 'womens-tailoring' | 'alterations' | 'abayas-jalabiyas' | 'kids-clothing';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  specialRequests?: string;
  pickupLocation?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'mens-tailoring',
    date: '2024-12-15',
    time: '18:00',
    address: 'حي النرجس، الرياض',
    status: 'pending',
    price: 350,
    details: 'تفصيل ثوب رجالي فاخر',
    numberOfPeople: 1,
    tourDuration: '5 أيام',
    specialRequests: 'قماش قطن خالص'
  },
  {
    id: '2',
    serviceType: 'womens-tailoring',
    date: '2024-12-10',
    time: '19:00',
    address: 'حي الملقا، الرياض',
    status: 'completed',
    price: 600,
    details: 'فستان سهرة',
    numberOfPeople: 1,
    tourDuration: '7 أيام'
  },
  {
    id: '3',
    serviceType: 'alterations',
    date: '2024-12-18',
    time: '16:00',
    address: 'حي العليا، الرياض',
    status: 'pending',
    price: 150,
    details: 'تعديل بنطال وتقصير كم قميص',
    numberOfPeople: 2,
    tourDuration: 'يوم واحد',
    specialRequests: 'تسليم سريع'
  },
  {
    id: '4',
    serviceType: 'abayas-jalabiyas',
    date: '2024-12-05',
    time: '20:00',
    address: 'حي الورود، الرياض',
    status: 'completed',
    price: 450,
    details: 'عباية مطرزة',
    numberOfPeople: 1,
    tourDuration: '7 أيام'
  },
  {
    id: '5',
    serviceType: 'kids-clothing',
    date: '2024-12-20',
    time: '12:00',
    address: 'حي الربوة، الرياض',
    status: 'in-progress',
    price: 200,
    details: 'زي مدرسي للأطفال',
    numberOfPeople: 2,
    tourDuration: '3 أيام',
    specialRequests: 'مقاسات دقيقة'
  },
  {
    id: '6',
    serviceType: 'mens-tailoring',
    date: '2024-11-28',
    time: '13:00',
    address: 'حي السلام، الرياض',
    status: 'completed',
    price: 800,
    details: 'بدلة رسمية كاملة',
    numberOfPeople: 1,
    tourDuration: '7 أيام'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@minahome.shop';

export default function AppMain() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'settings' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // إذا كان الحساب التجريبي، تحميل الطلبات الافتراضية
    if (userData.email === DEMO_EMAIL) {
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-green-700"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            onSelectService={() => setCurrentScreen('service')}
            onViewHistory={() => setCurrentScreen('history')}
            onViewProfile={() => setCurrentScreen('profile')}
            orders={orders}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection onSelectService={handleServiceSelect} />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onCancel={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory orders={orders} onReorder={handleReorder} />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user} 
            onLogout={handleLogout}
            onDeleteAccount={handleDeleteAccount}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onSettings={() => setCurrentScreen('settings')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'settings' && (
          <Settings onBack={() => setCurrentScreen('profile')} onLogout={handleLogout} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/40 backdrop-blur-sm border-t border-orange-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg scale-110'
                  : 'bg-orange-100 group-hover:bg-orange-200'
              }`}>
                <Home className={`w-5 h-5 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-orange-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-orange-600 font-medium'
                  : 'text-gray-600'
              }`}>
                الرئيسية
              </span>
              {currentScreen === 'home' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg scale-110'
                  : 'bg-orange-100 group-hover:bg-orange-200'
              }`}>
                <Scissors className={`w-5 h-5 transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-orange-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-orange-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حجز خدمة
              </span>
              {(currentScreen === 'service' || currentScreen === 'order') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg scale-110'
                  : 'bg-orange-100 group-hover:bg-orange-200'
              }`}>
                <ClipboardList className={`w-5 h-5 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-orange-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-orange-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حجوزاتي
              </span>
              {currentScreen === 'history' && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full"></div>
              )}
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'settings' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                ? 'transform -translate-y-2' 
                : ''
            }`}>
              <div className={`rounded-2xl p-3 transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'settings' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg scale-110'
                  : 'bg-orange-100 group-hover:bg-orange-200'
              }`}>
                <User className={`w-5 h-5 transition-all ${
                  currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'settings' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-white' : 'text-orange-600'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'settings' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'text-orange-600 font-medium'
                  : 'text-gray-600'
              }`}>
                حسابي
              </span>
              {(currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'settings' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms') && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full"></div>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
