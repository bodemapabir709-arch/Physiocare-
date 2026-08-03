import { useLanguage } from '../context/LanguageContext';
import { Calendar, ChevronRight, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const BLOG_POSTS = [
  {
    id: 1,
    titleEn: '5 Effective Exercises for Lower Back Pain Relief',
    titleBn: 'কোমর ব্যথা কমানোর ৫টি কার্যকরী ব্যায়াম',
    excerptEn: 'Lower back pain is a common issue for desk workers. Discover 5 simple yet effective stretches you can do at home to alleviate discomfort.',
    excerptBn: 'ডেস্কে বসে কাজ করা মানুষের জন্য কোমর ব্যথা একটি সাধারণ সমস্যা। ঘরে বসেই করা যায় এমন ৫টি সহজ ও কার্যকরী ব্যায়াম সম্পর্কে জানুন।',
    date: 'Oct 15, 2023',
    authorEn: 'Dr. Saifullah Rumi',
    authorBn: 'ডা. সাইফুল্লাহ রুমি',
    categoryEn: 'Exercise',
    categoryBn: 'ব্যায়াম'
  },
  {
    id: 2,
    titleEn: 'Understanding Posture Correction: Why It Matters',
    titleBn: 'সঠিক বসার ভঙ্গি (পোসচার) কেন এতটা গুরুত্বপূর্ণ?',
    excerptEn: 'Poor posture can lead to chronic neck and shoulder pain. Learn how ergonomic adjustments and specific exercises can fix your posture.',
    excerptBn: 'ভুলভাবে বসা বা শোয়ার কারণে দীর্ঘমেয়াদি ঘাড় ও কাঁধের ব্যথা হতে পারে। জেনে নিন কীভাবে সঠিক বসার ভঙ্গি আপনার জীবনমান উন্নত করতে পারে।',
    date: 'Sep 28, 2023',
    authorEn: 'Dr. Farhana Akter',
    authorBn: 'ডা. ফারহানা আক্তার',
    categoryEn: 'Ergonomics',
    categoryBn: 'আর্গোনমিক্স'
  },
  {
    id: 3,
    titleEn: 'Stroke Rehabilitation: The Golden Period of Recovery',
    titleBn: 'স্ট্রোক রিহ্যাবিলিটেশন: সুস্থতার সুবর্ণ সময়',
    excerptEn: 'The first few months after a stroke are critical for recovery. Find out how intensive neurological physiotherapy helps regain mobility.',
    excerptBn: 'স্ট্রোকের পর প্রথম কয়েক মাস সুস্থতার জন্য খুবই গুরুত্বপূর্ণ। স্নায়বিক ফিজিওথেরাপি কীভাবে প্যারালাইজড রোগীকে স্বাভাবিক জীবনে ফেরাতে সাহায্য করে তা জানুন।',
    date: 'Sep 10, 2023',
    authorEn: 'Dr. Tipe Dhor',
    authorBn: 'ডা. টিপে ধর',
    categoryEn: 'Neurology',
    categoryBn: 'নিউরোলোজি'
  }
];

export default function Blog() {
  const { t } = useLanguage();

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
            {t('Health Tips & Articles', 'স্বাস্থ্য পরামর্শ ও আর্টিকেল')}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            {t(
              'Read insights, health tips, and recovery guides written by our expert physiotherapy team.',
              'আমাদের বিশেষজ্ঞ থেরাপিস্টদের লেখা বিভিন্ন স্বাস্থ্য পরামর্শ, ব্যায়ামের নিয়মাবলী এবং রোগ সম্পর্কিত প্রবন্ধ পড়ুন।'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col">
              <div className="h-48 bg-slate-200 relative overflow-hidden">
                 <div className="absolute inset-0 bg-green-900/10 group-hover:bg-green-900/0 transition-colors z-10"></div>
                 {/* Placeholder abstract pattern for blog image */}
                 <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-green-100 via-slate-100 to-slate-200 group-hover:scale-105 transition-transform duration-500"></div>
                 <div className="absolute top-4 left-4 z-20">
                   <span className="bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                     {t(post.categoryEn, post.categoryBn)}
                   </span>
                 </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" /> {post.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" /> {t(post.authorEn, post.authorBn)}
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-green-700 transition-colors leading-tight">
                  {t(post.titleEn, post.titleBn)}
                </h2>
                
                <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                  {t(post.excerptEn, post.excerptBn)}
                </p>
                
                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <Link to="#" className="inline-flex items-center gap-1 text-sm font-bold text-green-700 hover:text-green-800 transition-colors">
                    {t('Read Full Article', 'সম্পূর্ণ আর্টিকেল পড়ুন')} <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        
      </div>
    </div>
  );
}
