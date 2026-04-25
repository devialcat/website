import { Facebook, Mail, MessageCircleMore } from 'lucide-react';

const methods = [
  { label: 'Zalo', href: 'https://zalo.me', icon: MessageCircleMore, color: 'text-blue-600' },
  { label: 'KakaoTalk', href: 'https://open.kakao.com', icon: MessageCircleMore, color: 'text-yellow-500' },
  { label: 'Gmail', href: 'mailto:quocsachdriver@gmail.com', icon: Mail, color: 'text-red-500' },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook, color: 'text-indigo-600' }
];

export function ContactSection() {
  return (
    <section id="contact" className="section-container pt-0">
      <h2 className="mb-6 text-2xl font-bold text-slate-900">Contact Quốc Sách</h2>
      <div className="grid gap-4 md:grid-cols-4">
        {methods.map((method) => (
          <a
            key={method.label}
            href={method.href}
            target="_blank"
            rel="noreferrer"
            className="glass flex items-center gap-3 p-5 transition hover:-translate-y-1"
          >
            <method.icon className={method.color} />
            <span className="font-semibold">{method.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
