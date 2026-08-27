// // client/src/pages/admin/components/SortableTable.jsx

// import { useState } from 'react'
// import {
//   DndContext,
//   closestCenter,
//   KeyboardSensor,
//   PointerSensor,
//   useSensor,
//   useSensors,
//   DragOverlay,
// } from '@dnd-kit/core'
// import {
//   SortableContext,
//   sortableKeyboardCoordinates,
//   useSortable,
//   verticalListSortingStrategy,
//   arrayMove,
// } from '@dnd-kit/sortable'
// import { CSS } from '@dnd-kit/utilities'
// import { MdDragIndicator } from 'react-icons/md'

// // ─── Sortable row wrapper ─────────────────────────────────────────────────────

// export function SortableRow({ id, children }) {
//   const {
//     attributes,
//     listeners,
//     setNodeRef,
//     transform,
//     transition,
//     isDragging,
//   } = useSortable({ id })

//   const style = {
//     transform: CSS.Transform.toString(transform),
//     transition,
//     opacity:   isDragging ? 0.4 : 1,
//     zIndex:    isDragging ? 1 : 'auto',
//   }

//   return (
//     <tr
//       ref={setNodeRef}
//       style={style}
//       className="hover:bg-white/[0.02] transition-colors group"
//     >
//       {/* Drag handle cell - prepend to children */}
//       <td className="pl-3 pr-1 py-4 w-8">
//         <button
//           {...attributes}
//           {...listeners}
//           className="text-border hover:text-muted transition-colors cursor-grab active:cursor-grabbing touch-none p-1"
//           title="Drag to reorder"
//         >
//           <MdDragIndicator className="text-lg" />
//         </button>
//       </td>
//       {children}
//     </tr>
//   )
// }

// // ─── Main sortable table ──────────────────────────────────────────────────────

// /**
//  * Props:
//  *   items        - array of objects with _id field
//  *   onReorder    - called with new ordered array after drag
//  *   headers      - array of { label, className? } for thead
//  *   renderRow    - (item) => <td> elements (no <tr> wrapper needed)
//  *   emptyState   - JSX shown when items is empty
//  *   loading      - bool
//  */
// export default function SortableTable({
//   items,
//   onReorder,
//   headers = [],
//   renderRow,
//   emptyState,
//   loading = false,
// }) {
//   const [activeId, setActiveId] = useState(null)

//   const sensors = useSensors(
//     useSensor(PointerSensor, {
//       activationConstraint: { distance: 5 }, // need 5px movement to start drag
//     }),
//     useSensor(KeyboardSensor, {
//       coordinateGetter: sortableKeyboardCoordinates,
//     })
//   )

//   const activeItem = items.find(i => i._id === activeId)

//   const handleDragStart = ({ active }) => {
//     setActiveId(active.id)
//   }

//   const handleDragEnd = ({ active, over }) => {
//     setActiveId(null)
//     if (!over || active.id === over.id) return

//     const oldIdx = items.findIndex(i => i._id === active.id)
//     const newIdx = items.findIndex(i => i._id === over.id)
//     const reordered = arrayMove(items, oldIdx, newIdx)
//     onReorder(reordered)
//   }

//   return (
//     <DndContext
//       sensors={sensors}
//       collisionDetection={closestCenter}
//       onDragStart={handleDragStart}
//       onDragEnd={handleDragEnd}
//     >
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm">
//           <thead>
//             <tr className="border-b border-border bg-darker">
//               {/* Drag handle column header */}
//               <th className="w-8 pl-3" />
//               {headers.map((h, i) => (
//                 <th
//                   key={i}
//                   className={`text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 ${h.className || ''}`}
//                 >
//                   {h.label}
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <SortableContext
//             items={items.map(i => i._id)}
//             strategy={verticalListSortingStrategy}
//           >
//             <tbody className="divide-y divide-border">
//               {loading && items.length === 0 ? (
//                 <tr>
//                   <td colSpan={headers.length + 1} className="text-center py-16 text-muted text-sm">
//                     Loading…
//                   </td>
//                 </tr>
//               ) : items.length === 0 ? (
//                 <tr>
//                   <td colSpan={headers.length + 1}>
//                     {emptyState}
//                   </td>
//                 </tr>
//               ) : (
//                 items.map(item => (
//                   <SortableRow key={item._id} id={item._id}>
//                     {renderRow(item)}
//                   </SortableRow>
//                 ))
//               )}
//             </tbody>
//           </SortableContext>
//         </table>
//       </div>

//       {/* Drag overlay - ghost element while dragging */}
//       <DragOverlay>
//         {activeItem ? (
//           <table className="w-full text-sm opacity-90 shadow-2xl">
//             <tbody>
//               <tr className="bg-card border border-primary/40 rounded-lg">
//                 <td className="pl-3 pr-1 py-4 w-8">
//                   <MdDragIndicator className="text-primary text-lg" />
//                 </td>
//                 {renderRow(activeItem)}
//               </tr>
//             </tbody>
//           </table>
//         ) : null}
//       </DragOverlay>
//     </DndContext>
//   )
// }


// client/src/pages/admin/components/SortableTable.jsx
// Full replacement

import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { MdDragIndicator, MdCheckCircle, MdSync } from 'react-icons/md'

// ─── Sortable row ─────────────────────────────────────────────────────────────

export function SortableRow({ id, children }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform:  CSS.Transform.toString(transform),
    transition,
    opacity:    isDragging ? 0.4 : 1,
    zIndex:     isDragging ? 1 : 'auto',
    position:   'relative',
  }

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className="hover:bg-white/[0.02] transition-colors group"
    >
      <td className="pl-3 pr-1 py-4 w-8">
        <button
          {...attributes}
          {...listeners}
          className="text-border hover:text-muted transition-colors cursor-grab active:cursor-grabbing touch-none p-1 opacity-0 group-hover:opacity-100"
          title="Drag to reorder"
        >
          <MdDragIndicator className="text-lg" />
        </button>
      </td>
      {children}
    </tr>
  )
}

// ─── Save status indicator ────────────────────────────────────────────────────

function SaveStatus({ status }) {
  if (!status) return null
  return (
    <div className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all
      ${status === 'saving'
        ? 'bg-primary/10 border-primary/20 text-primary'
        : 'bg-green-400/10 border-green-400/20 text-green-400'
      }`}
    >
      {status === 'saving'
        ? <><MdSync className="text-sm animate-spin" /> Saving order…</>
        : <><MdCheckCircle className="text-sm" /> Order saved</>
      }
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function SortableTable({
  items,
  onReorder,
  headers = [],
  renderRow,
  emptyState,
  loading = false,
  saveStatus = null,   // null | 'saving' | 'saved'
}) {
  const [activeId, setActiveId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const activeItem = items.find(i => i._id === activeId)

  const handleDragStart = ({ active }) => setActiveId(active.id)

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null)
    if (!over || active.id === over.id) return
    const oldIdx  = items.findIndex(i => i._id === active.id)
    const newIdx  = items.findIndex(i => i._id === over.id)
    const reordered = arrayMove(items, oldIdx, newIdx)
    onReorder(reordered)
  }

  return (
    <div>
      {/* Table header with save status */}
      {saveStatus && (
        <div className="flex items-center justify-end px-4 py-2 border-b border-border bg-darker">
          <SaveStatus status={saveStatus} />
        </div>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-darker">
                {/* Drag handle col */}
                <th className="w-8 pl-3" />
                {headers.map((h, i) => (
                  <th
                    key={i}
                    className={`text-left text-xs font-semibold text-muted uppercase tracking-wider px-4 py-3.5 ${h.className || ''}`}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>

            <SortableContext
              items={items.map(i => i._id)}
              strategy={verticalListSortingStrategy}
            >
              <tbody className="divide-y divide-border">
                {loading && items.length === 0 ? (
                  <tr>
                    <td colSpan={headers.length + 1} className="text-center py-16 text-muted text-sm">
                      Loading…
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={headers.length + 1}>{emptyState}</td>
                  </tr>
                ) : (
                  items.map(item => (
                    <SortableRow key={item._id} id={item._id}>
                      {renderRow(item)}
                    </SortableRow>
                  ))
                )}
              </tbody>
            </SortableContext>
          </table>
        </div>

        {/* Ghost while dragging */}
        <DragOverlay>
          {activeItem ? (
            <table className="w-full text-sm shadow-2xl rounded-lg overflow-hidden">
              <tbody>
                <tr className="bg-card border border-primary/40">
                  <td className="pl-3 pr-1 py-4 w-8">
                    <MdDragIndicator className="text-primary text-lg" />
                  </td>
                  {renderRow(activeItem)}
                </tr>
              </tbody>
            </table>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  )
}