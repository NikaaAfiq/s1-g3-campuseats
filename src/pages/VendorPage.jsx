import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { useAuth } from "../hooks/useAuth.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { ReviewsPanel } from "../features/reviews";
import { AllergenFilterBar } from "../features/allergens";
import { useAllergenMenu } from "../features/allergens/useAllergenMenu.js";

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams();
  const { vendor, loading, error } = useVendor(id);
  const { user } = useAuth();
  const { menu, shown, filters, setFilters } = useAllergenMenu(id);

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!vendor)
    return (
      <p>
        Vendor Not Found. <Link to="/">Back To Vendors List</Link>
      </p>
    );

  // Each cart line must know its vendor, so orders can split per vendor
  const withVendor = (item) => ({
    ...item,
    vendorId: vendor.id,
    vendorOwnerUid: vendor.ownerUid ?? null,
    vendorName: vendor.name,
  });
  const items = menu.map(withVendor);
  const shownItems = shown.map(withVendor);

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>
      <AllergenFilterBar items={items} filters={filters} onChange={setFilters} />
      {shownItems.length === 0 && items.length > 0 ? (
        <p className="muted">No dishes match your filter.</p>
      ) : (
        <MenuList items={shownItems} />
      )}
      <ReviewsPanel shopId={vendor.id} user={user} />
    </section>
  );
}

export default VendorPage;
