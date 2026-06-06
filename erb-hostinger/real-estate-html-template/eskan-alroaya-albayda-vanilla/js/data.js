// ========================================
// Properties Data
// ========================================

const properties = [
    {
        id: 1,
        title: "فيلا فاخرة في النزهة",
        type: "فيلا",
        price: "2,500,000 ريال",
        priceValue: 2500000,
        area: "450 م²",
        rooms: 5,
        bathrooms: 4,
        location: "جدة",
        neighborhood: "النزهة",
        description: "فيلا فاخرة بتصميم عصري في حي النزهة الراقي. تتميز بمساحات واسعة وإطلالة بانورامية رائعة. تشطيبات فاخرة ومرافق حديثة. موقع استراتيجي قريب من جميع الخدمات والمرافق الحيوية.",
        features: [
            "مسبح خاص",
            "حديقة واسعة",
            "مجلس رجال",
            "مجلس نساء",
            "غرفة خادمة",
            "مطبخ مجهز",
            "نظام أمني",
            "تكييف مركزي",
            "موقف سيارات",
            "مصعد"
        ],
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2023,
        parking: 3,
        floor: 2,
        furnished: true,
        view: "بحرية",
        coordinates: { lat: 21.5433, lng: 39.1728 }
    },
    {
        id: 2,
        title: "شقة عصرية في الصفا",
        type: "شقة",
        price: "850,000 ريال",
        priceValue: 850000,
        area: "180 م²",
        rooms: 3,
        bathrooms: 2,
        location: "جدة",
        neighborhood: "الصفا",
        description: "شقة عصرية بتصميم راقي في برج سكني فاخر بحي الصفا. تتميز بإطلالة مميزة ومساحات مريحة. تشطيبات عالية الجودة ومرافق متكاملة.",
        features: [
            "إطلالة مميزة",
            "مطبخ أمريكي",
            "شرفة واسعة",
            "أمن وحراسة",
            "موقف مغطى",
            "مصعد",
            "صالة رياضية",
            "حمام سباحة مشترك"
        ],
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
            "https://images.unsplash.com/photo-1560185007-5f0bb1866cab?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2022,
        parking: 2,
        floor: 8,
        furnished: false,
        view: "مدينة"
    },
    {
        id: 3,
        title: "دوبلكس فاخر في الروضة",
        type: "دوبلكس",
        price: "1,800,000 ريال",
        priceValue: 1800000,
        area: "320 م²",
        rooms: 4,
        bathrooms: 3,
        location: "جدة",
        neighborhood: "الروضة",
        description: "دوبلكس فاخر بتصميم معماري مميز في حي الروضة الراقي. مساحات واسعة وتوزيع مثالي. تشطيبات فاخرة ومرافق حديثة.",
        features: [
            "طابقين",
            "مدخل خاص",
            "حديقة صغيرة",
            "مطبخ مجهز",
            "غرفة غسيل",
            "تكييف مركزي",
            "نظام ذكي",
            "موقف خاص"
        ],
        images: [
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
            "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2023,
        parking: 2,
        furnished: true,
        view: "حديقة"
    },
    {
        id: 4,
        title: "شقة للإيجار في الحمراء",
        type: "شقة",
        price: "3,500 ريال/شهر",
        priceValue: 3500,
        area: "120 م²",
        rooms: 2,
        bathrooms: 2,
        location: "جدة",
        neighborhood: "الحمراء",
        description: "شقة مريحة للإيجار في موقع متميز بحي الحمراء. قريبة من جميع الخدمات والمرافق. مناسبة للعائلات الصغيرة.",
        features: [
            "مفروشة بالكامل",
            "مطبخ مجهز",
            "موقف سيارة",
            "أمن وحراسة",
            "قريبة من المدارس",
            "قريبة من المراكز التجارية"
        ],
        images: [
            "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800",
            "https://images.unsplash.com/photo-1560448204-444f65e1a0f8?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800",
        status: "للإيجار",
        featured: false,
        yearBuilt: 2021,
        parking: 1,
        floor: 3,
        furnished: true
    },
    {
        id: 5,
        title: "فيلا مودرن في الكورنيش",
        type: "فيلا",
        price: "3,200,000 ريال",
        priceValue: 3200000,
        area: "500 م²",
        rooms: 6,
        bathrooms: 5,
        location: "جدة",
        neighborhood: "الكورنيش",
        description: "فيلا مودرن بتصميم استثنائي على الكورنيش. إطلالة بحرية مباشرة ومساحات فاخرة. تشطيبات راقية ومرافق متكاملة.",
        features: [
            "إطلالة بحرية",
            "مسبح خاص",
            "حديقة كبيرة",
            "مجالس فاخرة",
            "مطبخ إيطالي",
            "غرف خدم",
            "مصعد",
            "نظام ذكي",
            "موقف 4 سيارات",
            "جاكوزي"
        ],
        images: [
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
            "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
        status: "للبيع",
        featured: true,
        yearBuilt: 2024,
        parking: 4,
        floor: 2,
        furnished: true,
        view: "بحرية",
        coordinates: { lat: 21.5169, lng: 39.1748 }
    },
    {
        id: 6,
        title: "شقة واسعة في النعيم",
        type: "شقة",
        price: "720,000 ريال",
        priceValue: 720000,
        area: "160 م²",
        rooms: 3,
        bathrooms: 2,
        location: "جدة",
        neighborhood: "النعيم",
        description: "شقة واسعة ومريحة في حي النعيم الحيوي. توزيع ممتاز ومساحات عملية. قريبة من جميع الخدمات.",
        features: [
            "مطبخ راكب",
            "صالة واسعة",
            "شرفة",
            "موقف سيارة",
            "مصعد",
            "أمن وحراسة"
        ],
        images: [
            "https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800",
            "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=800"
        ],
        mainImage: "https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=800",
        status: "للبيع",
        featured: false,
        yearBuilt: 2020,
        parking: 1,
        floor: 5,
        furnished: false
    }
];

// ========================================
// Helper Functions
// ========================================

function getPropertyById(id) {
    return properties.find(p => p.id === id);
}

function getFeaturedProperties() {
    return properties.filter(p => p.featured);
}

function getPropertiesByType(type) {
    return properties.filter(p => p.type === type);
}

function getPropertiesByNeighborhood(neighborhood) {
    return properties.filter(p => p.neighborhood === neighborhood);
}

function getPropertiesByStatus(status) {
    return properties.filter(p => p.status === status);
}

// ========================================
// Export for use in other modules
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        properties,
        getPropertyById,
        getFeaturedProperties,
        getPropertiesByType,
        getPropertiesByNeighborhood,
        getPropertiesByStatus
    };
}
