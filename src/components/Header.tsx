import logo from "@/assets/orel-logo.png";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="OREL IT Logo" className="h-10 w-10" />
          <div>
            <h1 className="text-xl font-bold text-foreground">OREL IT</h1>
            <p className="text-xs text-muted-foreground">Careers</p>
          </div>
        </div>
      </div>
    </header>
  );
};
