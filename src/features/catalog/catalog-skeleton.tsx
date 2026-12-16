import { Skeleton } from "@/components/ui/skeleton";

export function CatalogSkeleton({ count = 6, listing = false }: { count?: number; listing?: boolean }) {
  return <div role="status" aria-label="Chargement du catalogue" className={listing ? "listing-grid" : "product-grid"} aria-busy="true">
    <span className="sr-only">Chargement du catalogue...</span>
    {Array.from({ length: count }, (_, index) => <article key={index} aria-hidden="true" className="product-card">
      <div className="product-visual"><div className="product-photo"><Skeleton className="absolute inset-0 rounded-none motion-reduce:animate-none" /></div></div>
      <div className="product-info">
        <div className={listing ? "w-full space-y-2" : "min-w-0 flex-1 space-y-2"}>
          {listing && <div className="listing-product-status"><Skeleton className="h-3 w-24" /></div>}
          <div className="eyebrow"><Skeleton className="h-3 w-1/3" /></div>
          <h3><Skeleton className="h-6 w-3/4" /></h3>
          {listing && <div className="listing-product-description space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/2" /></div>}
        </div>
        <div><Skeleton className="h-5 w-24" /></div>
      </div>
      <Skeleton className="product-quote-button rounded-md" />
    </article>)}
  </div>;
}
