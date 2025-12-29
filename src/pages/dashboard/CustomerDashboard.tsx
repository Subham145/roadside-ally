import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Car,
  Menu,
  X,
  Bell,
  User,
  MapPin,
  Clock,
  AlertTriangle,
  Wrench,
  Phone,
  Plus,
  ChevronRight,
  CheckCircle,
  Loader2,
  Navigation,
  Battery,
  Fuel,
  Key,
  Truck,
  Star,
  MessageCircle,
} from "lucide-react";

const CustomerDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [requestStep, setRequestStep] = useState(1);
  const [selectedProblem, setSelectedProblem] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState("car");

  // Mock data
  const user = {
    name: "John Doe",
    email: "john@example.com",
    avatar: null,
  };

  const activeRequest = {
    id: "REQ-001",
    status: "on_the_way",
    problem: "Flat Tire",
    mechanic: {
      name: "Mike's Auto Service",
      rating: 4.8,
      phone: "+1 555 123 4567",
      eta: "12 mins",
    },
    location: "123 Main Street, Downtown",
    createdAt: "10 mins ago",
  };

  const recentRequests = [
    {
      id: "REQ-002",
      problem: "Battery Jump Start",
      date: "Dec 27, 2024",
      status: "completed",
      amount: "$45",
    },
    {
      id: "REQ-003",
      problem: "Fuel Delivery",
      date: "Dec 20, 2024",
      status: "completed",
      amount: "$35",
    },
    {
      id: "REQ-004",
      problem: "Towing Service",
      date: "Dec 15, 2024",
      status: "completed",
      amount: "$120",
    },
  ];

  const problemTypes = [
    { id: "flat_tire", icon: Car, label: "Flat Tire" },
    { id: "battery", icon: Battery, label: "Dead Battery" },
    { id: "fuel", icon: Fuel, label: "Out of Fuel" },
    { id: "lockout", icon: Key, label: "Locked Out" },
    { id: "towing", icon: Truck, label: "Need Towing" },
    { id: "other", icon: Wrench, label: "Other Issue" },
  ];

  const statusColors = {
    pending: "bg-warning/10 text-warning",
    accepted: "bg-accent/10 text-accent",
    on_the_way: "bg-accent/10 text-accent",
    in_progress: "bg-primary/10 text-primary",
    completed: "bg-success/10 text-success",
    cancelled: "bg-destructive/10 text-destructive",
  };

  const statusLabels = {
    pending: "Pending",
    accepted: "Accepted",
    on_the_way: "On the Way",
    in_progress: "In Progress",
    completed: "Completed",
    cancelled: "Cancelled",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center">
            <Car className="w-4 h-4 text-accent-foreground" />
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
                <Car className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="font-display font-bold text-lg">RoadRescue</span>
            </Link>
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
              Request History
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <Car className="w-5 h-5" />
              My Vehicles
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <User className="w-5 h-5" />
              Profile
            </a>
          </nav>

          {/* User Info */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary">
              <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center text-accent-foreground font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{user.name}</p>
                <p className="text-sm text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:pl-64 pt-16 lg:pt-0">
        {/* Desktop Header */}
        <header className="hidden lg:flex h-16 items-center justify-between px-8 border-b border-border bg-card">
          <h1 className="font-display font-bold text-xl text-foreground">Dashboard</h1>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center text-accent-foreground font-bold">
                {user.name.charAt(0)}
              </div>
              <span className="font-medium text-foreground">{user.name}</span>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          {/* Request Help Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Button
              variant="hero"
              size="xl"
              className="w-full sm:w-auto"
              onClick={() => setShowRequestModal(true)}
            >
              <AlertTriangle className="w-5 h-5" />
              Request Roadside Assistance
            </Button>
          </motion.div>

          {/* Active Request Card */}
          {activeRequest && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8"
            >
              <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
                <div className="bg-gradient-accent p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent-foreground/20 flex items-center justify-center">
                        <Loader2 className="w-5 h-5 text-accent-foreground animate-spin" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-accent-foreground">Active Request</h3>
                        <p className="text-sm text-accent-foreground/80">{activeRequest.id}</p>
                      </div>
                    </div>
                    <span className="bg-accent-foreground/20 text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {statusLabels[activeRequest.status as keyof typeof statusLabels]}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Problem & Location */}
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                          <AlertTriangle className="w-5 h-5 text-destructive" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Problem</p>
                          <p className="font-semibold text-foreground">{activeRequest.problem}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Location</p>
                          <p className="font-semibold text-foreground">{activeRequest.location}</p>
                        </div>
                      </div>
                    </div>

                    {/* Mechanic Info */}
                    <div className="bg-secondary rounded-xl p-4">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
                          {activeRequest.mechanic.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{activeRequest.mechanic.name}</p>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-accent fill-accent" />
                            <span className="text-sm text-muted-foreground">{activeRequest.mechanic.rating}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-accent font-medium">
                          <Clock className="w-4 h-4" />
                          ETA: {activeRequest.mechanic.eta}
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <MessageCircle className="w-4 h-4" />
                          </Button>
                          <Button variant="accent" size="sm">
                            <Phone className="w-4 h-4" />
                            Call
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Recent Requests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-xl text-foreground">Recent Requests</h2>
              <Button variant="ghost" size="sm">
                View All
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="bg-card rounded-2xl border border-border shadow-card overflow-hidden">
              <div className="divide-y divide-border">
                {recentRequests.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-success" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{request.problem}</p>
                        <p className="text-sm text-muted-foreground">{request.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{request.amount}</p>
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                          statusColors[request.status as keyof typeof statusColors]
                        }`}
                      >
                        {statusLabels[request.status as keyof typeof statusLabels]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
            onClick={() => setShowRequestModal(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-card rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-semibold text-xl text-foreground">
                  Request Assistance
                </h2>
                <button
                  onClick={() => setShowRequestModal(false)}
                  className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress */}
              <div className="flex items-center gap-2 mt-4">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`flex-1 h-1 rounded-full ${
                      step <= requestStep ? "bg-accent" : "bg-secondary"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="p-6">
              {requestStep === 1 && (
                <div className="space-y-4">
                  <h3 className="font-medium text-foreground mb-4">What's the problem?</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {problemTypes.map((problem) => (
                      <button
                        key={problem.id}
                        onClick={() => setSelectedProblem(problem.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                          selectedProblem === problem.id
                            ? "border-accent bg-accent/10"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            selectedProblem === problem.id
                              ? "bg-accent text-accent-foreground"
                              : "bg-secondary text-foreground"
                          }`}
                        >
                          <problem.icon className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-medium text-foreground">{problem.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {requestStep === 2 && (
                <div className="space-y-4">
                  <h3 className="font-medium text-foreground mb-4">Vehicle Type</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "bike", label: "Two-Wheeler" },
                      { id: "car", label: "Four-Wheeler" },
                    ].map((vehicle) => (
                      <button
                        key={vehicle.id}
                        onClick={() => setSelectedVehicle(vehicle.id)}
                        className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                          selectedVehicle === vehicle.id
                            ? "border-accent bg-accent/10"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <Car className="w-8 h-8" />
                        <span className="text-sm font-medium">{vehicle.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2 mt-6">
                    <label className="text-sm font-medium text-foreground">Additional Details</label>
                    <Input placeholder="Describe the issue (optional)" className="h-12" />
                  </div>
                </div>
              )}

              {requestStep === 3 && (
                <div className="space-y-4">
                  <h3 className="font-medium text-foreground mb-4">Confirm Location</h3>
                  <div className="bg-secondary rounded-xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Current Location</p>
                      <p className="text-sm text-muted-foreground">123 Main Street, Downtown</p>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-4 mt-4">
                    <p className="text-sm text-muted-foreground mb-2">Estimated Cost</p>
                    <p className="font-display font-bold text-2xl text-foreground">$35 - $50</p>
                    <p className="text-xs text-muted-foreground mt-1">Final price may vary based on service</p>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-border flex gap-3">
              {requestStep > 1 && (
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setRequestStep(requestStep - 1)}
                >
                  Back
                </Button>
              )}
              <Button
                variant="hero"
                className="flex-1"
                onClick={() => {
                  if (requestStep < 3) {
                    setRequestStep(requestStep + 1);
                  } else {
                    setShowRequestModal(false);
                    setRequestStep(1);
                  }
                }}
              >
                {requestStep === 3 ? "Confirm Request" : "Continue"}
              </Button>
            </div>
          </motion.div>
        </div>
      )}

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

export default CustomerDashboard;
