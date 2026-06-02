export function SiteFooter() {
  return (
    <footer className="bg-green-800 dark:bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🌱</span>
              <h4 className="text-xl font-bold">Pati Pépinière</h4>
            </div>
            <p className="text-green-200">
              Votre partenaire pour une agriculture prospère et durable au Bénin.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <p className="text-green-200">📞 +229 68 99 57 90</p>
            <p className="text-green-200">📍 Bénin</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Horaires</h4>
            <p className="text-green-200">Lun - Sam : 7h - 18h</p>
            <p className="text-green-200">Dimanche : Sur rendez-vous</p>
          </div>
        </div>
        <div className="border-t border-green-700 dark:border-gray-700 mt-8 pt-8 text-center text-green-300">
          © {new Date().getFullYear()} Pati Pépinière. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
