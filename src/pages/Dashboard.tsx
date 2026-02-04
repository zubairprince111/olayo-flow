import { mockProjects, mockClients, mockTasks, mockInvoices, mockEquipment } from '@/data/mockData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSlideOver } from '@/contexts/SlideOverContext';
import {
  FolderKanban,
  Users,
  Receipt,
  TrendingUp,
  Clock,
  AlertCircle,
  CheckCircle2,
  Code,
  Video,
  Palette,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const modeIcons = {
  web_development: Code,
  media_production: Video,
  graphic_design: Palette,
};

const modeColors = {
  web_development: 'text-mode-web bg-mode-web/10',
  media_production: 'text-mode-media bg-mode-media/10',
  graphic_design: 'text-mode-design bg-mode-design/10',
};

export default function Dashboard() {
  const { openSlideOver } = useSlideOver();

  const activeProjects = mockProjects.filter((p) => p.status === 'active');
  const activeClients = mockClients.filter((c) => c.is_active);
  const pendingInvoices = mockInvoices.filter((i) => ['sent', 'overdue'].includes(i.status));
  const overdueInvoices = mockInvoices.filter((i) => i.status === 'overdue');

  const totalPending = pendingInvoices.reduce((sum, i) => sum + i.total, 0);
  const totalOverdue = overdueInvoices.reduce((sum, i) => sum + i.total, 0);

  const tasksInProgress = mockTasks.filter((t) => t.status === 'in_progress').length;
  const tasksDone = mockTasks.filter((t) => t.status === 'done').length;
  const totalTasks = mockTasks.length;
  const taskProgress = totalTasks > 0 ? (tasksDone / totalTasks) * 100 : 0;

  return (
    <div className="h-full overflow-auto scrollbar-thin">
      <div className="p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back. Here's what's happening with your projects.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Projects
              </CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeProjects.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {mockProjects.filter((p) => p.status === 'on_hold').length} on hold
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Clients
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeClients.length}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {mockClients.length} total clients
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Invoices
              </CardTitle>
              <Receipt className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalPending.toLocaleString()}</div>
              {totalOverdue > 0 && (
                <p className="text-xs text-status-error mt-1 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  ${totalOverdue.toLocaleString()} overdue
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Task Progress
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tasksDone}/{totalTasks}</div>
              <Progress value={taskProgress} className="mt-2 h-1.5" />
            </CardContent>
          </Card>
        </div>

        {/* Main content grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Active Projects */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderKanban className="h-5 w-5" />
                Active Projects
              </CardTitle>
              <CardDescription>Your current projects and their status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeProjects.map((project) => {
                const ModeIcon = modeIcons[project.mode];
                const projectTasks = mockTasks.filter((t) => t.project_id === project.id);
                const completedTasks = projectTasks.filter((t) => t.status === 'done').length;
                const progress = projectTasks.length > 0 
                  ? (completedTasks / projectTasks.length) * 100 
                  : 0;

                return (
                  <div
                    key={project.id}
                    onClick={() => openSlideOver('project', project.id)}
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer group"
                  >
                    <div className={cn('p-2.5 rounded-lg', modeColors[project.mode])}>
                      <ModeIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate group-hover:text-primary transition-colors">
                        {project.name}
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <Progress value={progress} className="h-1.5 flex-1 max-w-32" />
                        <span className="text-xs text-muted-foreground">
                          {completedTasks}/{projectTasks.length} tasks
                        </span>
                      </div>
                    </div>
                    {project.due_date && (
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(project.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Recent Activity / Tasks */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                In Progress
              </CardTitle>
              <CardDescription>Tasks currently being worked on</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockTasks
                .filter((t) => t.status === 'in_progress')
                .slice(0, 5)
                .map((task) => {
                  const project = mockProjects.find((p) => p.id === task.project_id);
                  
                  return (
                    <div
                      key={task.id}
                      className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
                    >
                      <div className="w-2 h-2 rounded-full bg-status-warning mt-2" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{task.title}</p>
                        {project && (
                          <p className="text-xs text-muted-foreground truncate mt-0.5">
                            {project.name}
                          </p>
                        )}
                      </div>
                      {task.priority === 'high' || task.priority === 'urgent' ? (
                        <Badge variant="destructive" className="text-xs">
                          {task.priority}
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-xs">
                          {task.priority}
                        </Badge>
                      )}
                    </div>
                  );
                })}
            </CardContent>
          </Card>
        </div>

        {/* Equipment & Invoices row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Equipment Status */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Equipment Status</CardTitle>
              <CardDescription>Current inventory availability</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-status-success/10 border border-status-success/20">
                  <p className="text-2xl font-bold text-status-success">
                    {mockEquipment.filter((e) => e.status === 'available').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Available</p>
                </div>
                <div className="p-4 rounded-xl bg-status-warning/10 border border-status-warning/20">
                  <p className="text-2xl font-bold text-status-warning">
                    {mockEquipment.filter((e) => e.status === 'checked_out').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Checked Out</p>
                </div>
                <div className="p-4 rounded-xl bg-status-error/10 border border-status-error/20">
                  <p className="text-2xl font-bold text-status-error">
                    {mockEquipment.filter((e) => e.status === 'in_maintenance').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Maintenance</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary border border-border">
                  <p className="text-2xl font-bold">
                    {mockEquipment.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Items</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Invoices */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Recent Invoices</CardTitle>
              <CardDescription>Latest billing activity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockInvoices.slice(0, 4).map((invoice) => {
                const client = mockClients.find((c) => c.id === invoice.client_id);
                
                return (
                  <div
                    key={invoice.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono">{invoice.invoice_number}</span>
                        <Badge
                          variant="outline"
                          className={cn(
                            'text-xs',
                            invoice.status === 'paid' && 'text-status-success border-status-success/30',
                            invoice.status === 'overdue' && 'text-status-error border-status-error/30',
                            invoice.status === 'sent' && 'text-status-info border-status-info/30',
                            invoice.status === 'draft' && 'text-muted-foreground border-border'
                          )}
                        >
                          {invoice.status}
                        </Badge>
                      </div>
                      {client && (
                        <p className="text-xs text-muted-foreground mt-0.5">{client.company_name}</p>
                      )}
                    </div>
                    <span className="text-sm font-medium">${invoice.total.toLocaleString()}</span>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
