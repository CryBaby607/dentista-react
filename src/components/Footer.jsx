import MaterialIcon from './MaterialIcon';

const Footer = () => (
  <footer className="bg-gray-50 pt-24 pb-12 px-6 md:px-12" id="contact">
    <div className="max-w-[1000px] mx-auto">
      <div className="bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
        
        {/* Información de contacto */}
        <div className="p-12 md:p-16 md:w-3/5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-10">
              <MaterialIcon name="dentistry" className="text-3xl text-slate-900" />
              <h2 className="text-slate-900 text-2xl font-serif font-bold">BrightSmile</h2>
            </div>
            
            <div className="space-y-8">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Dirección</p>
                <p className="text-slate-800 font-serif text-lg leading-relaxed">
                  123 Wellness Blvd, Suite 400<br />
                  Health City, HC 90210
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-8">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Contacto</p>
                  <p className="text-slate-800 font-medium">(555) 123-4567</p>
                  <p className="text-slate-500 text-sm">hello@brightsmileclinic.com</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Horarios</p>
                  <p className="text-slate-800 text-sm">Lun - Vie: 8am - 6pm</p>
                  <p className="text-slate-800 text-sm">Sáb: 9am - 2pm</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Redes sociales */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex gap-4">
            <a className="text-slate-400 hover:text-slate-900 transition-colors" href="#" aria-label="Twitter">
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
              </svg>
            </a>
            <a className="text-slate-400 hover:text-slate-900 transition-colors" href="#" aria-label="Instagram">
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.072 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
              </svg>
            </a>
          </div>
        </div>
        
        {/* Mapa */}
        <div className="md:w-2/5 relative bg-slate-900 min-h-[300px] md:min-h-auto">
          <img
            alt="Mapa estilizado de ubicación en el centro de la ciudad"
            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQU5m6FeiEpG7MdlobdeoYHYXHQXPLDblfbipvYJWk4EzvNbnYb81L_1d4LkKC9T5NdZohqDJ4G2GBQyfEyBqK1jpgRPr_0JkyqBedllQjaDEwqFSFxPBsTzSWQjN0MFXknwlnDpmnylk1RRmPk5toSsYV60zPneouGjalUDf9BC8RYfTucR3ZohcRsRNQuo1K6c9Fp-U7MNlBaSkOz-iFxTm2W9VNWfaA1UECs7KTjHkTtkPyQirHws2j9hnqnocqnPNtKiHK8SM"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="size-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <MaterialIcon name="location_on" className="text-3xl text-white" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="mt-12 text-center text-xs text-slate-400 font-light">
        <p>© 2024 BrightSmile Dental Clinic. Todos los derechos reservados.</p>
      </div>
    </div>
  </footer>
);

export default Footer;