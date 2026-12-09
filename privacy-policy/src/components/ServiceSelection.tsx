import { ServiceType } from '../App';
import { Shirt, Sparkles, Scissors, CircleDot, Baby, Check, ArrowLeft } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'mens-tailoring' as ServiceType,
      name: 'تفصيل رجالي',
      description: 'ثياب وبدل رجالية بقصات عصرية',
      icon: Shirt,
      price: 'من 250 ريال',
      color: 'from-orange-500 via-orange-600 to-orange-700',
      features: ['ثياب فاخرة', 'بدل رسمية', 'قمصان مفصلة', 'مقاسات دقيقة']
    },
    {
      id: 'womens-tailoring' as ServiceType,
      name: 'تفصيل نسائي',
      icon: Sparkles,
      description: 'فساتين وملابس نسائية بتصاميم راقية',
      price: 'من 300 ريال',
      color: 'from-yellow-500 via-yellow-600 to-orange-500',
      features: ['فساتين سهرة', 'ملابس يومية', 'تصاميم عصرية', 'أقمشة فاخرة']
    },
    {
      id: 'alterations' as ServiceType,
      name: 'تعديلات وإصلاحات',
      icon: Scissors,
      description: 'تعديل المقاسات وإصلاح الملابس',
      price: 'من 50 ريال',
      color: 'from-yellow-400 via-orange-400 to-orange-500',
      features: ['تضييق وتوسيع', 'تقصير وإطالة', 'تغيير أزرار', 'إصلاح سحابات']
    },
    {
      id: 'abayas-thobes' as ServiceType,
      name: 'عبايات وجلابيات',
      icon: CircleDot,
      description: 'عبايات نسائية وجلابيات رجالية',
      price: 'من 200 ريال',
      color: 'from-orange-400 via-orange-500 to-orange-600',
      features: ['عبايات مطرزة', 'جلابيات فاخرة', 'تصاميم خليجية', 'قماش ممتاز']
    },
    {
      id: 'kids-tailoring' as ServiceType,
      name: 'تفصيل أطفال',
      icon: Baby,
      description: 'ملابس أطفال مريحة وعصرية',
      price: 'من 100 ريال',
      color: 'from-orange-600 via-orange-700 to-orange-800',
      features: ['أزياء مدرسية', 'ملابس مناسبات', 'تصاميم مرحة', 'قماش آمن']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-50 p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر نوع الخدمة</h2>
        <p className="text-gray-600">اختر خدمة الخياطة المناسبة لاحتياجاتك</p>
      </div>

      <div className="space-y-4">
        {services.map(service => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              onClick={() => onSelectService(service.id)}
              className="bg-white/40 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-orange-50 transition-all cursor-pointer active:scale-98"
            >
              <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <IconComponent className="w-10 h-10" />
                    <div>
                      <h3 className="text-white mb-1">{service.name}</h3>
                      <p className="text-sm text-white/90">{service.description}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-white/90">{service.price}</p>
                  <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm transition-colors text-white flex items-center gap-1">
                    احجز الآن
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-3">المميزات:</p>
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-orange-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 bg-gradient-to-br from-orange-100 via-yellow-100 to-orange-100 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 text-orange-600" />
          <div>
            <p className="text-sm text-gray-700 mb-1">خياط متنقل احترافي</p>
            <p className="text-xs text-gray-600">
              نأتي إليك في منزلك مع أفضل الخياطين وأجود الأقمشة لتفصيل مثالي
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}