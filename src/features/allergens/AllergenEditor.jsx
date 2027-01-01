// Feature: Allergen and halal info
// Owner: 2419961
import { useState } from 'react'
import { AllergenFields } from './AllergenFields.jsx'
import { setItemInfo } from './service.js'

export function AllergenEditor({ vendorId, item }) {
  const saved = { halal: item.halal === true, allergens: item.allergens ?? [] }
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(saved)
  const [error, setError] = useState('')

  function handleSave() {
    setError('')
    setItemInfo(vendorId, item.id, value).catch((err) => setError(err.message))
    setOpen(false)
  }

  function handleCancel() {
    setValue(saved)
    setOpen(false)
  }

  if (!open) {
    return (
      <div className="allergen-editor">
        <button type="button" className="link" onClick={() => setOpen(true)}>
          Edit halal and allergens
        </button>
        {error && <p className="field-error" role="alert">{error}</p>}
      </div>
    )
  }

  return (
    <div className="allergen-editor">
      <AllergenFields value={value} onChange={setValue} />
      <button type="button" className="btn" onClick={handleSave}>Save</button>
      <button type="button" className="link" onClick={handleCancel}>Cancel</button>
    </div>
  )
}
