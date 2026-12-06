import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { House, Plus } from 'lucide-react'
import { navItems } from '../../navItems'
import { serviceHierarchy } from '../../data/serviceHierarchy'
import AddServiceItemDialog from '../../components/AddServiceItemDialog'

// Reuse the same icon the sidebar uses for this page
const PageIcon = navItems.find((item) => item.path === '/service-hierarchy').icon

function label(node) {
  return node.type ? `${node.name} · ${node.type}` : node.name
}

// Draws one node. Groups call TreeNode again for their children.
function TreeNode({ node, parent, onAddItem, onEditTemplate }) {
  if (node.children) {
    return (
      <details open={node.open}>
        <summary>{label(node)}</summary>
        {node.children.length === 0 && <div className="tree-leaf">No items yet</div>}
        {node.children.map((child) => (
          <TreeNode
            key={child.name}
            node={child}
            parent={label(node)}
            onAddItem={onAddItem}
            onEditTemplate={onEditTemplate}
          />
        ))}
      </details>
    )
  }

  return (
    <div className="tree-leaf">
      {node.showIcon && <PageIcon className="icon" />}
      <span>{label(node)}</span>
      {node.actions?.map((action) => (
        <button
          key={action}
          className="link-button"
          onClick={() => {
            if (action === 'Add item') onAddItem(node, parent)
            if (action === 'Edit template') onEditTemplate(node, parent)
          }}
        >
          {action === 'Add item' && <Plus className="icon" />}
          {action}
        </button>
      ))}
    </div>
  )
}

export default function ServiceHierarchy() {
  const navigate = useNavigate()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [parent, setParent] = useState('Gross Motor – Mobility · Subdomain')
  const [itemName, setItemName] = useState('Ambulation')
  const [arabicName, setArabicName] = useState('')
  const [itemType, setItemType] = useState('Skill')
  const [active, setActive] = useState(true)

  function openAddItem(node, parentLabel) {
    setParent(
      parentLabel
        || (node ? `${node.name}${node.type ? ` · ${node.type}` : ''}` : 'Service hierarchy')
    )
    setItemName(node?.name === 'Ambulation' ? 'Ambulation' : '')
    setArabicName('')
    setItemType('Skill')
    setActive(true)
    setDialogOpen(true)
  }

  function closeDialog() {
    setDialogOpen(false)
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Clinic operations</span>
          <h1>Service hierarchy</h1>
          <p className="subheading">Organization configuration · Local draft changes only</p>
        </div>
        <div className="heading-actions">
          <Link className="btn secondary" to="/">
            <House className="icon" /> Operations home
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <div className="card-head-title">
            <span className="card-icon"><PageIcon className="icon" /></span>
            <h2>Service hierarchy</h2>
          </div>
          <button className="link-button" onClick={() => openAddItem()}>
            <Plus className="icon" /> Add new item
          </button>
        </div>

        <div className="tree">
          {serviceHierarchy.map((node) => (
            <TreeNode
              key={node.name}
              node={node}
              onAddItem={openAddItem}
              onEditTemplate={(goal, parentLabel) => navigate('/goal-template-builder', {
                state: { goal, parent: parentLabel },
              })}
            />
          ))}
        </div>
      </div>

      <AddServiceItemDialog
        open={dialogOpen}
        parent={parent}
        itemName={itemName}
        arabicName={arabicName}
        itemType={itemType}
        active={active}
        onItemNameChange={setItemName}
        onArabicNameChange={setArabicName}
        onItemTypeChange={setItemType}
        onActiveChange={setActive}
        onClose={closeDialog}
      />
    </>
  )
}