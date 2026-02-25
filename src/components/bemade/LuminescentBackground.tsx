const LuminescentBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large bordeaux orb - top left */}
      <div 
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[80px] animate-orb-1"
      />
      
      {/* Large teal orb - bottom right */}
      <div 
        className="absolute -bottom-48 -right-48 w-[700px] h-[700px] rounded-full bg-secondary/10 blur-[100px] animate-orb-2"
      />
      
      {/* Medium bordeaux orb - center right */}
      <div 
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[80px] animate-orb-3"
      />

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-transparent" />
    </div>
  );
};

export default LuminescentBackground;
