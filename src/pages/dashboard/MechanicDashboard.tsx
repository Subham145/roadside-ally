import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Car,
  Menu,
  X,
  Bell,
  User,
  MapPin,
  Clock,
  DollarSign,
  Wrench,
  Phone,
  ChevronRight,
  CheckCircle,
  Navigation,
  Star,
  MessageCircle,
  TrendingUp,
  Calendar,
  Settings,
  XCircle,
  AlertTriangle,
} from "lucide-react";

const MechanicDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  // Mock data
  const user = {
    name: "Mike's Auto Service",
    email: "mike@autoservice.com",
    rating: 4.8,
    completedJobs: 342,
    avatar: null,
  };

  const pendingRequests = [
    {
      id: "REQ-005",
      customer: "John Doe",
      problem: "Flat Tire",
      vehicle: "Honda City (2022)",
      distance: "2.3 km",
      location: "456 Oak Avenue, Uptown",
      estimatedPay: "$45",
      requestedAt: "2 mins ago",
    },
    {
      id: "REQ-006",
      customer: "Sarah Smith",
      problem: "Dead Battery",
      vehicle: "Toyota Camry (2020)",
      distance: "4.1 km",
      location: "789 Pine Street, Midtown",
      estimatedPay: "$55",
      requestedAt: "5 mins ago",
    },
  ];

  const activeJob = {
    id: "REQ-004",
    customer: {
      name: "Emily Johnson",
      phone: "+1 555 987 6543",
    },
    problem: "Engine Won't Start",
    vehicle: "Ford Focus (2019)",
    location: "321 Elm Road, Downtown",
    acceptedAt: "15 mins ago",
    status: "in_progress",
  };

  const stats = [
    { icon: CheckCircle, label: "Completed", value: "12", sublabel: "This week" },
    { icon: DollarSign, label: "Earnings", value: "$580", sublabel: "This week" },
    { icon: Star, label: "Rating", value: "4.8", sublabel: "142 reviews" },
    { icon: Clock, label: "Avg Response", value: "8m", sublabel: "This month" },
  ];

  const recentJobs = [
    {
      id: "REQ-001",
      customer: "Alex Brown",
      problem: "Fuel Delivery",
      date: "Dec 28, 2024",
      amount: "$35",
      rating: 5,
    },
    {
      id: "REQ-002",
      customer: "Lisa Green",
      problem: "Tire Change",
      date: "Dec 28, 2024",
      amount: "$50",
      rating: 5,
    },
    {
      id: "REQ-003",
      customer: "Tom Wilson",
      problem: "Jump Start",
      date: "Dec 27, 2024",
      amount: "$40",
      rating: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center">
            <Wrench className="w-4 h-4 text-accent-foreground" />
          </div>
          <span className="font-display font-bold text-lg">RoadRescue</span>
        </Link>
        <div className="flex items-center gap-2">
          <button className="relative p-2 text-muted-foreground hover:text-foreground">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-foreground"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center">
                <Wrench className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="font-display font-bold text-lg">RoadRescue</span>
            </Link>
          </div>

          {/* Availability Toggle */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between p-4 rounded-xl bg-secondary">
              <div>
                <p className="font-medium text-foreground">Availability</p>
                <p className={`text-sm ${isAvailable ? "text-success" : "text-muted-foreground"}`}>
                  {isAvailable ? "Online - Receiving requests" : "Offline"}
                </p>
              </div>
              <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-accent/10 text-accent font-medium"
            >
              <Navigation className="w-5 h-5" />
              Dashboard
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <Clock className="w-5 h-5" />
              Job History
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <DollarSign className="w-5 h-5" />
              Earnings
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <Calendar className="w-5 h-5" />
              Schedule
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <Settings className="w-5 h-5" />
              Settings
            </a>
          </nav>

          {/* User Info */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                M
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{user.name}</p>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-accent fill-accent" />
                  <span className="text-sm text-muted-foreground">{user.rating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64 pt-16 lg:pt-0">
        {/* Desktop Header */}
        <header className="hidden lg:flex h-16 items-center justify-between px-8 border-b border-border bg-card">
          <h1 className="font-display font-bold text-xl text-foreground">Mechanic Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary">
              <div className={`w-2 h-2 rounded-full ${isAvailable ? "bg-success" : "bg-muted-foreground"}`} />
              <span className="text-sm font-medium">{isAvailable ? "Online" : "Offline"}</span>
              <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
            </div>
            <button className="relative p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </button>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-card rounded-2xl p-4 border border-border shadow-card"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-accent" />
                  </div>
                </div>
                <p className="font-display font-bold text-2xl text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.sublabel}</p>
              </div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Pending Requests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-semibold text-xl text-foreground">
                  Incoming Requests
                  {pendingRequests.length > 0 && (
                    <span className="ml-2 px-2 py-0.5 bg-accent text-accent-foreground text-sm rounded-full">
                      {pendingRequests.length}
                    </span>
                  )}
                </h2>
              </div>

              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div
                    key={request.id}
                    className="bg-card rounded-2xl border border-border shadow-card overflow-hidden"
                  >
                    <div className="p-4 border-b border-border">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-warning" />
                          <span className="font-semibold text-foreground">{request.problem}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{request.requestedAt}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {request.customer}
                        </span>
                        <span className="flex items-center gap-1">
                          <Car className="w-4 h-4" />
                          {request.vehicle}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-secondary/50">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-accent" />
                          <span className="text-muted-foreground">{request.distance} away</span>
                        </div>
                        <div className="font-semibold text-foreground">{request.estimatedPay}</div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{request.location}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1">
                          <XCircle className="w-4 h-4" />
                          Decline
                        </Button>
                        <Button variant="hero" className="flex-1">
                          <CheckCircle className="w-4 h-4" />
                          Accept
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Active Job & Recent History */}
            <div className="space-y-8">
              {/* Active Job */}
              {activeJob && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="font-display font-semibold text-xl text-foreground mb-4">
                    Current Job
                  </h2>
                  <div className="bg-gradient-primary rounded-2xl overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="bg-primary-foreground/20 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                          In Progress
                        </span>
                        <span className="text-primary-foreground/70 text-sm">
                          Started {activeJob.acceptedAt}
                        </span>
                      </div>

                      <h3 className="font-semibold text-xl text-primary-foreground mb-2">
                        {activeJob.problem}
                      </h3>
                      <p className="text-primary-foreground/70 mb-4">{activeJob.vehicle}</p>

                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold">
                          {activeJob.customer.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-primary-foreground">{activeJob.customer.name}</p>
                          <p className="text-sm text-primary-foreground/70">{activeJob.location}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          className="flex-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                        >
                          <Phone className="w-4 h-4" />
                          Call
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                        >
                          <Navigation className="w-4 h-4" />
                          Navigate
                        </Button>
                        <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
                          <CheckCircle className="w-4 h-4" />
                          Complete
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Recent Jobs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display font-semibold text-xl text-foreground">Recent Jobs</h2>
                  <Button variant="ghost" size="sm">
                    View All
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>

                <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
                  <div className="divide-y divide-border">
                    {recentJobs.map((job) => (
                      <div
                        key={job.id}
                        className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-success" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{job.problem}</p>
                            <p className="text-sm text-muted-foreground">{job.customer} • {job.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">{job.amount}</p>
                          <div className="flex items-center gap-1 justify-end">
                            {Array.from({ length: job.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 text-accent fill-accent" />
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default MechanicDashboard;
