import { useState } from "react";
import { Link, useParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { useAuth } from "../hooks/useAuth.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import { ReviewsPanel } from "../features/reviews";
import { AllergenFilterBar, filterMenu } from "../features/allergens";

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams();
  const { vendor, menu, loading, error } = useVendor(id);
  const { user } = useAuth();
  const [filters, setFilters] = useState({ halalOnly: false, avoid: [] });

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
  const items = menu.map((item) => ({
    ...item,
    vendorId: vendor.id,
    vendorOwnerUid: vendor.ownerUid ?? null,
    vendorName: vendor.name,
  }));

  const shown = filterMenu(items, filters);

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
      {shown.length === 0 && items.length > 0 ? (
        <p className="muted">No dishes match your filter.</p>
      ) : (
        <MenuList items={shown} />
      )}
      <ReviewsPanel shopId={vendor.id} user={user} />
    </section>
  );
}

export default VendorPage;
