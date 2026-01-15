import { useState } from 'react';
import MaterialIcon from './MaterialIcon';

// Componente de item de FAQ (Accordion)
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <details className="group" open={isOpen} onToggle={(e) => setIsOpen(e.target.open)}>
      <summary className="flex items-center justify-between py-6 cursor-pointer list-none text-slate-900 hover:text-blue-500 transition-colors">
        <span className="text-xl font-serif font-medium">{question}</span>
        <MaterialIcon
          name="add"
          className={`text-slate-400 font-light transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-500' : ''}`}
        />
      </summary>
      <div className="pb-8 text-slate-500 font-light leading-relaxed">{answer}</div>
    </details>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      question: '¿Qué servicios ofrecen?',
      answer: 'Ofrecemos una atención dental integral de alta gama que incluye limpiezas preventivas, ortodoncia invisible, diseño de sonrisa, implantes y odontología restauradora. Todo bajo un mismo techo y con tecnología de punta.'
    },
    {
      question: '¿Cómo puedo agendar una cita?',
      answer: 'Priorizamos el trato personal. Puede agendar llamando directamente al (555) 123-4567. Estamos implementando una agenda digital exclusiva para pacientes registrados que estará disponible en breve.'
    },
    {
      question: '¿Aceptan seguros médicos?',
      answer: 'Trabajamos con una selección de seguros premium y ofrecemos planes de financiación personalizados. Contacte a nuestro concierge administrativo para verificar su cobertura específica.'
    },
    {
      question: '¿Cuáles son las normas de higiene?',
      answer: 'Superamos los estándares de la industria. Cada sala es sanitizada con tecnología UV-C entre pacientes, y todo el instrumental pasa por un riguroso proceso de esterilización hospitalaria. Su seguridad es absoluta.'
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-white" id="faq">
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 text-4xl font-serif mb-4">Preguntas Frecuentes</h2>
          <p className="text-slate-500 font-light text-lg">Claridad ante sus dudas.</p>
        </div>
        
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;