const LuminescentBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large bordeaux orb - top left */}
      <div 
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] animate-orb-1"
      />
      
      {/* Large teal orb - bottom right */}
      <div 
        className="absolute -bottom-48 -right-48 w-[700px] h-[700px] rounded-full bg-secondary/10 blur-[150px] animate-orb-2"
      />
      
      {/* Medium bordeaux orb - center right */}
      <div 
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] animate-orb-3"
      />
      
      {/* Medium teal orb - center left */}
      <div 
        className="absolute top-2/3 left-1/4 w-[350px] h-[350px] rounded-full bg-secondary/8 blur-[80px] animate-orb-2"
        style={{ animationDelay: "-10s" }}
      />

      {/* Small glowing particles */}
      <div 
        className="absolute top-1/4 left-1/3 w-4 h-4 rounded-full bg-primary/40 blur-sm animate-particle"
      />
      <div 
        className="absolute top-1/2 right-1/3 w-3 h-3 rounded-full bg-secondary/50 blur-sm animate-particle"
        style={{ animationDelay: "-1s" }}
      />
      <div 
        className="absolute bottom-1/3 left-1/2 w-5 h-5 rounded-full bg-primary/30 blur-sm animate-particle"
        style={{ animationDelay: "-2s" }}
      />
      <div 
        className="absolute top-3/4 right-1/4 w-3 h-3 rounded-full bg-secondary/40 blur-sm animate-particle"
        style={{ animationDelay: "-3s" }}
      />
      <div 
        className="absolute top-1/6 right-1/2 w-4 h-4 rounded-full bg-primary/25 blur-sm animate-particle"
        style={{ animationDelay: "-0.5s" }}
      />

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-transparent" />
    </div>
  );
};

export default LuminescentBackground;
