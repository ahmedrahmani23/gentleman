// Configuration des informations personnelles

const profileConfig = {
    // Informations de base


    name: "GENTLEMAN",
    bio: "Prêt-à-porter Homme | Élégance • Raffinement • Style ",
    profileImage: "https://i.ibb.co/vxKLwF2w/image.jpg",
    





    // Réseaux sociaux
    socialLinks: {
        facebook: "https://www.facebook.com/share/1AUrFNKY6d/?mibextid=wwXIfr",
        instagram: "https://www.instagram.com/gentlemann_166?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
        tiktok: "https://www.tiktok.com/@gentleman.bainem?is_from_webapp=1&sender_device=pc",
        whatsapp: "+213553448936",
        telegram: "+213553448936",
        linkedin: "daisyparkhouse",
        snapchat: "https://www.snapchat.com/@sheikh_tidiane?sender_web_id=792b2a4d-05d3-4e8f-a5e0-1aeb89eba722&device_type=desktop&is_copy_url=true",
        email: " gentlemanalger@gmail.com",
        website: "https://www.youtube.com/",
        maps: "https://share.google/T1z7NAFbftnLYNKZy",
        phone: "+213553448936"
    },
    






    // Activation des icônes (mettre true pour afficher, false pour masquer)
    enabledIcons: {
        facebook: true,      // Afficher Facebook
        instagram: false,     // Afficher Instagram
        tiktok: true,        // Afficher TikTok
        whatsapp: true,      // Afficher WhatsApp
        telegram: true,      // Afficher Telegram
        linkedin: false,     // Afficher LinkedIn (mettre true pour l'activer)
        website: false,       // Afficher Site Web
        maps: false,          // Afficher Maps
        phone: true,         // Afficher Téléphone
        snapchat: false,      // Afficher Snapchat
        email: true,         // Afficher Email
    },
    
};



























// Ne pas modifier ci-dessous
if (typeof module !== 'undefined' && module.exports) {
    module.exports = profileConfig;
} else {
    window.profileConfig = profileConfig;
}
