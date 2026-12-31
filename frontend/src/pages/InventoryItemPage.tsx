import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './InventoryItemPage.css'

type Item = {
  id: number
  productName: string
  quantity: number
  description: string
  type: string
  price: number
  updatedAt: string
  warehouseId: number
}

type Warehouse = {
  id: number
  warehouseName: string
  warehouseAddress: string
  inventoryCount: number
  capacity: number
}

// TODO: I need to replace this with the fetch calls
const MOCK_ITEM: Item = {
  id: 1,
  productName: 'Sample Monitor',
  quantity: 42,
  description: '27 inch 4K IPS monitor with USB-C docking.',
  type: 'Monitor',
  price: 199.99,
  updatedAt: '2026-12-29T15:42:00',
  warehouseId: 1,
}

const MOCK_WAREHOUSES: Warehouse[] = [
  { id: 1, warehouseName: 'Warehouse 1', warehouseAddress: '123 Main St, Anytown, USA', inventoryCount: 800, capacity: 1000 },
  { id: 2, warehouseName: 'Warehouse 2', warehouseAddress: '456 Oak Ave, Somewhere, USA', inventoryCount: 300, capacity: 600 },
]

const LOW_STOCK_LIMIT = 10 

// ---- Edit form state  ----
type Draft = {
  productName: string
  type: string
  description: string
  price: string
  quantity: string
  warehouseId: string
}

type Change = { label: string; from: string; to: string }

function toDraft(item: Item): Draft {
  return {
    productName: item.productName,
    type: item.type,
    description: item.description,
    price: item.price.toFixed(2),
    quantity: String(item.quantity),
    warehouseId: String(item.warehouseId),
  }
}

const money = (n: number) => `$${n.toFixed(2)}`

function InventoryItemPage() {
  const { id } = useParams() // /inventory/:id we ignore it for now( we already have mock data  )

  const [item, setItem] = useState<Item>(MOCK_ITEM)
  const [warehouses, setWarehouses] = useState<Warehouse[]>(MOCK_WAREHOUSES)

  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState<Draft>(toDraft(MOCK_ITEM))
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({})

  const [delta, setDelta] = useState(0) // quantity adjustment
  const [confirm, setConfirm] = useState<'save' | 'adjust' | null>(null)
  const [toast, setToast] = useState('')

  const warehouse = warehouses.find((w) => w.id === item.warehouseId)!
  const freeSpace = warehouse.capacity - warehouse.inventoryCount
  const usedPct = Math.min(100, Math.round((warehouse.inventoryCount / warehouse.capacity) * 100))

  const status =
    item.quantity === 0 ? 'Out of stock' : item.quantity <= LOW_STOCK_LIMIT ? 'Low stock' : 'In stock'


  const changes = getChanges()
  const hasChanges = changes.length > 0

  function getChanges(): Change[] {
    const list: Change[] = []
    const whName = (wid: number) => warehouses.find((w) => w.id === wid)?.warehouseName ?? ''
    if (draft.productName.trim() !== item.productName) list.push({ label: 'Name', from: item.productName, to: draft.productName.trim() })
    if (draft.type.trim() !== item.type) list.push({ label: 'Type', from: item.type, to: draft.type.trim() })
    if (draft.description.trim() !== item.description) list.push({ label: 'Description', from: item.description || '(empty)', to: draft.description.trim() || '(empty)' })
    if (Number(draft.price) !== item.price) list.push({ label: 'Price', from: money(item.price), to: money(Number(draft.price)) })
    if (Number(draft.quantity) !== item.quantity) list.push({ label: 'Quantity', from: String(item.quantity), to: draft.quantity })
    if (Number(draft.warehouseId) !== item.warehouseId) list.push({ label: 'Warehouse', from: whName(item.warehouseId), to: whName(Number(draft.warehouseId)) })
    return list
  }

  function validate() {
    const e: Partial<Record<keyof Draft, string>> = {}
    const qty = Number(draft.quantity)
    const price = Number(draft.price)
    if (!draft.productName.trim()) e.productName = 'Name is required.'
    if (draft.productName.length > 100) e.productName = 'Max 100 characters.'
    if (draft.price === '' || isNaN(price) || price < 0) e.price = 'Enter a price of 0 or more.'
    if (draft.quantity === '' || !Number.isInteger(qty) || qty < 0) e.quantity = 'Enter a whole number of 0 or more.'

    // capacity check for the target warehouse
    const target = warehouses.find((w) => w.id === Number(draft.warehouseId))!
    const sameWarehouse = target.id === item.warehouseId
    const free = target.capacity - target.inventoryCount + (sameWarehouse ? item.quantity : 0)
    if (!e.quantity && qty > free) {
      const msg = `Over capacity (${free} free in ${target.warehouseName}).`
      if (sameWarehouse) e.quantity = msg
      else e.warehouseId = msg
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function startEdit() {
    setDraft(toDraft(item))
    setErrors({})
    setIsEditing(true)
  }

  function cancelEdit() {
    if (hasChanges && !window.confirm('Discard your unsaved changes?')) return
    setIsEditing(false)
    setErrors({})
  }

  function handleSave() {
    if (validate()) setConfirm('save')
  }

  // Applies a changed item and keeps the warehouse counts in sync
  function commit(next: Item, message: string) {
    setWarehouses((list) =>
      list.map((w) => {
        let count = w.inventoryCount
        if (w.id === item.warehouseId) count -= item.quantity
        if (w.id === next.warehouseId) count += next.quantity
        return { ...w, inventoryCount: count }
      }),
    )
    setItem({ ...next, updatedAt: new Date().toISOString() })
    setToast(message)
  }

  function confirmSave() {
    commit(
      {
        ...item,
        productName: draft.productName.trim(),
        type: draft.type.trim(),
        description: draft.description.trim(),
        price: Number(draft.price),
        quantity: Number(draft.quantity),
        warehouseId: Number(draft.warehouseId),
      },
      'Changes saved.',
    )
    setConfirm(null)
    setIsEditing(false)
  }

  // ---- Adjust quantity ----
  const adjustedQty = item.quantity + delta
  let adjustError = ''
  if (adjustedQty < 0) adjustError = 'Quantity cannot go below 0.'
  else if (delta > freeSpace) adjustError = `Only ${freeSpace} free in ${warehouse.warehouseName}.`

  function confirmAdjust() {
    commit({ ...item, quantity: adjustedQty }, 'Quantity updated.')
    setDelta(0)
    setConfirm(null)
  }

  // Auto-hide toast
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3000)
    return () => clearTimeout(t)
  }, [toast])

  // Warn on browser refresh/close with unsaved edits
  useEffect(() => {
    if (!isEditing || !hasChanges) return
    const handler = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', handler)
    return () => window.removeEventListener('beforeunload', handler)
  })

  const field = (key: keyof Draft) => ({
    value: draft[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setDraft({ ...draft, [key]: e.target.value }),
  })

  return (
    <div className="item-page" data-item-id={id}>
      {/* Header */}
      <div className="item-header">
        <div>
          <p className="item-breadcrumb">
            <Link to="/inventory">Inventory</Link> &gt; {item.productName}
          </p>
          <h1>
            {item.productName} <span className="item-tag">{item.type}</span>
            <span className="item-id">ID #{item.id}</span>
          </h1>
        </div>
        {!isEditing && (
          <button className="item-btn" onClick={startEdit}>
            Edit
          </button>
        )}
      </div>

      {toast && <div className="item-toast" role="status">{toast}</div>}

      {/* Summary cards */}
      <div className="item-cards">
        <div className="item-box">
          <p className="item-label">Quantity</p>
          <p className="item-big">{item.quantity} units</p>
          <span className={`item-status ${status === 'In stock' ? '' : 'warn'}`}>{status}</span>
        </div>
        <div className="item-box">
          <p className="item-label">Price</p>
          <p className="item-big">{money(item.price)}</p>
          <p className="item-muted">Total value: {money(item.price * item.quantity)}</p>
        </div>
        <div className="item-box">
          <p className="item-label">Warehouse</p>
          <p className="item-big">
            <Link to={`/warehouses/${warehouse.id}`}>{warehouse.warehouseName}</Link>
          </p>
          <p className="item-muted">
            {warehouse.inventoryCount} / {warehouse.capacity} units
          </p>
          <div className="item-bar">
            <div className={`item-bar-fill ${usedPct >= 95 ? 'red' : usedPct >= 80 ? 'amber' : ''}`} style={{ width: `${usedPct}%` }} />
          </div>
        </div>
      </div>

      {/* Main row */}
      <div className="item-main">
        {/* Product details */}
        <div className="item-box item-details">
          <h2>Product Details</h2>
          <div className="item-grid">
            <label>
              Name
              {isEditing ? <input {...field('productName')} maxLength={100} /> : <p>{item.productName}</p>}
              {errors.productName && <span className="item-error">{errors.productName}</span>}
            </label>
            <label>
              Type
              {isEditing ? <input {...field('type')} maxLength={100} /> : <p>{item.type}</p>}
            </label>
            <label>
              Price ($)
              {isEditing ? <input type="number" step="0.01" min="0" {...field('price')} /> : <p>{money(item.price)}</p>}
              {errors.price && <span className="item-error">{errors.price}</span>}
            </label>
            <label>
              Quantity
              {isEditing ? <input type="number" step="1" min="0" {...field('quantity')} /> : <p>{item.quantity}</p>}
              {errors.quantity && <span className="item-error">{errors.quantity}</span>}
            </label>
            <label>
              Warehouse
              {isEditing ? (
                <select {...field('warehouseId')}>
                  {warehouses.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.warehouseName} ({w.capacity - w.inventoryCount} free)
                    </option>
                  ))}
                </select>
              ) : (
                <p>{warehouse.warehouseName}</p>
              )}
              {errors.warehouseId && <span className="item-error">{errors.warehouseId}</span>}
            </label>
            <label className="full">
              Description
              {isEditing ? (
                <>
                  <textarea rows={3} maxLength={255} {...field('description')} />
                  <span className="item-muted">{draft.description.length}/255</span>
                </>
              ) : (
                <p>{item.description || '—'}</p>
              )}
            </label>
          </div>

          {isEditing && (
            <div className="item-actions">
              <button className="item-btn" onClick={cancelEdit}>Cancel</button>
              <button className="item-btn primary" onClick={handleSave} disabled={!hasChanges}>
                Save changes
              </button>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="item-side">
          <div className="item-box">
            <h2>Adjust quantity</h2>
            <div className="item-adjust">
              <button className="item-btn" onClick={() => setDelta(delta - 1)}>−</button>
              <input
                type="number"
                value={delta}
                onChange={(e) => setDelta(Math.trunc(Number(e.target.value)) || 0)}
                aria-label="Quantity change"
              />
              <button className="item-btn" onClick={() => setDelta(delta + 1)}>+</button>
            </div>
            <p className="item-muted">
              {item.quantity} → {adjustedQty}
            </p>
            {adjustError && <span className="item-error">{adjustError}</span>}
            <button
              className="item-btn primary"
              disabled={delta === 0 || !!adjustError || isEditing}
              onClick={() => setConfirm('adjust')}
            >
              Apply
            </button>
          </div>

          <div className="item-box">
            <h2>Warehouse</h2>
            <p><strong>{warehouse.warehouseName}</strong></p>
            <p className="item-muted">{warehouse.warehouseAddress}</p>
            <Link className="item-btn" to={`/warehouses/${warehouse.id}`}>View warehouse →</Link>
          </div>
        </div>
      </div>

      <p className="item-muted">Last updated: {new Date(item.updatedAt).toLocaleString()}</p>

      {/* Confirm dialog */}
      {confirm && (
        <div className="item-overlay">
          <div className="item-modal" role="dialog" aria-modal="true">
            {confirm === 'save' ? (
              <>
                <h2>Confirm changes</h2>
                <ul>
                  {changes.map((c) => (
                    <li key={c.label}>
                      <strong>{c.label}:</strong> {c.from} → {c.to}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h2>Confirm quantity change</h2>
                <p>Change quantity from {item.quantity} to {adjustedQty}?</p>
              </>
            )}
            <div className="item-actions">
              <button className="item-btn" onClick={() => setConfirm(null)}>Cancel</button>
              <button className="item-btn primary" onClick={confirm === 'save' ? confirmSave : confirmAdjust}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default InventoryItemPage