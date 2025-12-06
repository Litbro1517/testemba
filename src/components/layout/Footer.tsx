import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/about", label: "من نحن" },
    { href: "/info", label: "المعلومات الأساسية" },
    { href: "/privacy", label: "سياسة الخصوصية" },
    { href: "/terms", label: "الشروط والأحكام" },
    { href: "/#contact", label: "اتصل بنا" },
  ];

  return (
    <footer className="bg-[#16498c] text-white">
      <div className="container-custom section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#dcfe11] flex items-center justify-center">
                <span className="text-[#0b3f59] font-heading font-bold text-xl">CC</span>
              </div>
              <span className="font-heading font-bold text-xl">Coin Carrière</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              منصتك المثلى للتسويق السياحي الاحترافي. نساعد وكالات السفر والسياحة على تحسين أداء حملاتها الإعلانية وزيادة العائد على الاستثمار.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">روابط سريعة</h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-white/80 hover:text-[#dcfe11] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">الدعم والمساعدة</h3>
            <nav className="flex flex-col gap-3">
              {footerLinks.slice(3).map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-white/80 hover:text-[#dcfe11] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="#contact"
                className="text-white/80 hover:text-[#dcfe11] transition-colors duration-200"
              >
                المشاركة في الحدث
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm">
            <p>© {currentYear} Coin Carrière. جميع الحقوق محفوظة.</p>
            <p>صُنع بـ ❤️ لوكالات السياحة</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
