import {
  LayoutDashboard, History, Brain, MessageSquareText, Wand2, Map as MapIcon, FlaskConical, Network,
  Webhook, Database, Beaker, ListChecks, Activity, ShieldCheck, Radar, Receipt, KanbanSquare, Library,
  Building2, MessagesSquare, Inbox,
} from 'lucide-react'

// One icon map for every surface that lists TestOps Hub modules (overview grid,
// tour list, lightbox). `icon` names in tourModules resolve here.
const ICONS = {
  LayoutDashboard, History, Brain, MessageSquareText, Wand2, Map: MapIcon, FlaskConical, Network,
  Webhook, Database, Beaker, ListChecks, Activity, ShieldCheck, Radar, Receipt, KanbanSquare, Library,
  Building2, MessagesSquare, Inbox,
}

export const moduleIcon = (name) => ICONS[name] || Brain

// Group modules by category, preserving declaration order + each module's global index.
export function groupModules(list) {
  const order = []
  const map = {}
  list.forEach((m, i) => {
    if (!map[m.category]) { map[m.category] = []; order.push(m.category) }
    map[m.category].push({ ...m, index: i })
  })
  return order.map((cat) => ({ cat, items: map[cat] }))
}
