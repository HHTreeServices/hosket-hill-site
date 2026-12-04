// Grey block used wherever a photo has not been supplied yet. Keep the label
// specific so it is clear which photo is needed.
export function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={`Placeholder image: ${label}`}>
      <span>Photo needed: {label}</span>
    </div>
  );
}
