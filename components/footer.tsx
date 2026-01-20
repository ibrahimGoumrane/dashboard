export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-2">
            <img
              src="/dashboard/financiana_logo.jpeg"
              alt="Financiana Logo"
              className="h-8 w-8 rounded-lg object-cover"
            />
            <span className="text-lg font-bold text-foreground">
              Financiana
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Financiana. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
