export const SERVICES = [
  {
    id: 's1',
    nameEn: 'Orthopedic Physiotherapy',
    nameBn: 'অর্থোপেডিক ফিজিওথেরাপি',
    price: 800,
    duration: 45,
    descriptionEn: 'Specialized treatment for musculoskeletal conditions including back pain, neck pain, arthritis, and post-surgical rehabilitation. We use evidence-based techniques to restore your mobility.',
    descriptionBn: 'পেশী ও হাড়ের বিভিন্ন সমস্যা যেমন কোমর ব্যথা, ঘাড় ব্যথা, আর্থ্রাইটিস এবং সার্জারি পরবর্তী পুনর্বাসনের জন্য বিশেষায়িত চিকিৎসা।',
    sessionsEn: 'Typically 6-12 sessions',
    sessionsBn: 'সাধারণত ৬-১২ সেশন'
  },
  {
    id: 's2',
    nameEn: 'Neurological Rehabilitation',
    nameBn: 'স্নায়বিক পুনর্বাসন',
    price: 1200,
    duration: 60,
    descriptionEn: 'Comprehensive rehabilitation for stroke, Parkinson’s, spinal cord injuries, and other neurological disorders aimed at maximizing independence.',
    descriptionBn: 'স্ট্রোক, পারকিনসন্স, স্পাইনাল কর্ড ইনজুরি এবং অন্যান্য স্নায়বিক রোগের জন্য সমন্বিত পুনর্বাসন ব্যবস্থা।',
    sessionsEn: 'Varies based on condition',
    sessionsBn: 'অবস্থা অনুযায়ী পরিবর্তনশীল'
  },
  {
    id: 's3',
    nameEn: 'Sports Injury Therapy',
    nameBn: 'ক্রীড়া আঘাত থেরাপি',
    price: 1000,
    duration: 50,
    descriptionEn: 'Targeted recovery for athletes and active individuals suffering from sprains, strains, ACL tears, or sports-related injuries.',
    descriptionBn: 'খেলাধুলাজনিত আঘাত, মচকে যাওয়া, লিগামেন্ট ইনজুরি থেকে দ্রুত সুস্থতার জন্য বিশেষায়িত থেরাপি।',
    sessionsEn: 'Usually 4-8 sessions',
    sessionsBn: 'সাধারণত ৪-৮ সেশন'
  },
  {
    id: 's4',
    nameEn: "Women's Health",
    nameBn: 'নারী স্বাস্থ্য ফিজিওথেরাপি',
    price: 900,
    duration: 45,
    descriptionEn: 'Dedicated care for pregnancy-related pain, pelvic floor dysfunction, and postpartum recovery provided by specialized female therapists.',
    descriptionBn: 'গর্ভাবস্থাকালীন ব্যথা, পেলভিক ফ্লোর সমস্যা এবং সন্তান প্রসব পরবর্তী সুস্থতার জন্য নারী থেরাপিস্ট দ্বারা বিশেষায়িত সেবা।',
    sessionsEn: 'Typically 4-6 sessions',
    sessionsBn: 'সাধারণত ৪-৬ সেশন'
  },
  {
    id: 's5',
    nameEn: 'Manual Therapy',
    nameBn: 'ম্যানুয়াল থেরাপি',
    price: 700,
    duration: 40,
    descriptionEn: 'Hands-on techniques to manipulate joints and soft tissues, reducing pain and increasing range of motion.',
    descriptionBn: 'হাতের মাধ্যমে বিশেষ কৌশলে জয়েন্ট ও সফট টিস্যুর চিকিৎসা, যা ব্যথা কমায় এবং নড়াচড়া সহজ করে।',
    sessionsEn: 'Typically 3-6 sessions',
    sessionsBn: 'সাধারণত ৩-৬ সেশন'
  },
  {
    id: 's6',
    nameEn: 'Electrotherapy',
    nameBn: 'ইলেক্ট্রোথেরাপি',
    price: 600,
    duration: 30,
    descriptionEn: 'Use of electrical energy (TENS, Ultrasound, laser) to speed up healing, reduce inflammation, and manage chronic pain.',
    descriptionBn: 'ব্যথা কমানো, প্রদাহ দূর করা এবং দ্রুত সুস্থতার জন্য আধুনিক মেশিনের (TENS, Ultrasound, Laser) মাধ্যমে চিকিৎসা।',
    sessionsEn: 'Typically 6-10 sessions',
    sessionsBn: 'সাধারণত ৬-১০ সেশন'
  }
];

export const THERAPISTS = [
  {
    id: 't1',
    nameEn: 'Dr. Saifullah Rumi',
    nameBn: 'ডা. সাইফুল্লাহ রুমি',
    degreeEn: 'BPT (DU), PGT (Orthopedics)',
    degreeBn: 'বিপিটি (ঢাবি), পিজিটি (অর্থোপেডিক্স)',
    specializationEn: 'Senior Orthopedic & Sports Physiotherapist',
    specializationBn: 'সিনিয়র অর্থোপেডিক ও স্পোর্টস ফিজিওথেরাপিস্ট'
  },
  {
    id: 't2',
    nameEn: 'Dr. Tipe Dhor',
    nameBn: 'ডা. টিপে ধর',
    degreeEn: 'BPT (CRP), PGT (Neurology)',
    degreeBn: 'বিপিটি (সিআরপি), পিজিটি (নিউরোলোজি)',
    specializationEn: 'Neurological Rehabilitation Specialist',
    specializationBn: 'স্নায়বিক পুনর্বাসন বিশেষজ্ঞ'
  },
  {
    id: 't3',
    nameEn: 'Dr. Farhana Akter',
    nameBn: 'ডা. ফারহানা আক্তার',
    degreeEn: 'BPT (DU), MPH',
    degreeBn: 'বিপিটি (ঢাবি), এমপিএইচ',
    specializationEn: "Women's Health & Ergonomics Expert",
    specializationBn: 'নারী স্বাস্থ্য ও আর্গোনমিক্স বিশেষজ্ঞ'
  }
];
