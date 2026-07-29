import { Bell, CheckCircle, AlertCircle, Clock, ArrowRight, X } from "lucide-react";
import { useState } from "react";

interface Notification {
  id: string;
  type: "repayment" | "success" | "alert" | "reminder";
  title: string;
  message: string;
  time: string;
  read: boolean;
  amount?: number;
  dueDate?: string;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "repayment",
    title: "EMI Due Tomorrow",
    message: "Your EMI of ₹14,250 for Business Growth Loan is due on Feb 21, 2026",
    time: "2 hours ago",
    read: false,
    amount: 14250,
    dueDate: "Feb 21, 2026",
  },
  {
    id: "2",
    type: "alert",
    title: "Payment Reminder",
    message: "Don't forget! Your EMI payment is scheduled for tomorrow. Ensure sufficient balance.",
    time: "5 hours ago",
    read: false,
  },
  {
    id: "3",
    type: "success",
    title: "Payment Successful",
    message: "Your EMI payment of ₹14,250 has been processed successfully.",
    time: "Yesterday",
    read: true,
    amount: 14250,
  },
  {
    id: "4",
    type: "reminder",
    title: "Upcoming EMI - 5 Days",
    message: "Your next EMI of ₹14,250 is due on Feb 26, 2026",
    time: "2 days ago",
    read: true,
    amount: 14250,
    dueDate: "Feb 26, 2026",
  },
  {
    id: "5",
    type: "success",
    title: "Loan Disbursed",
    message: "Your Business Growth Loan of ₹3,00,000 has been credited to your account.",
    time: "1 week ago",
    read: true,
    amount: 300000,
  },
  {
    id: "6",
    type: "alert",
    title: "Credit Score Updated",
    message: "Your credit score has been updated to 742. Great improvement!",
    time: "1 week ago",
    read: true,
  },
];

export function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const filteredNotifications =
    filter === "unread"
      ? notifications.filter((n) => !n.read)
      : notifications;

  const getIcon = (type: string) => {
    switch (type) {
      case "repayment":
        return <Clock className="w-5 h-5" />;
      case "success":
        return <CheckCircle className="w-5 h-5" />;
      case "alert":
        return <AlertCircle className="w-5 h-5" />;
      case "reminder":
        return <Bell className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "repayment":
        return "text-primary bg-primary/10";
      case "success":
        return "text-secondary bg-secondary/10";
      case "alert":
        return "text-destructive bg-destructive/10";
      case "reminder":
        return "text-muted-foreground bg-muted";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-foreground">Notifications</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-sm text-primary hover:underline"
          >
            Mark all read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 bg-muted/50 rounded-lg p-1">
        <button
          onClick={() => setFilter("all")}
          className={`flex-1 py-2 px-3 rounded-md text-sm transition-colors ${
            filter === "all"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter("unread")}
          className={`flex-1 py-2 px-3 rounded-md text-sm transition-colors ${
            filter === "unread"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-foreground mb-2">No notifications</h3>
            <p className="text-sm text-muted-foreground">
              You're all caught up! Check back later for updates.
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-card rounded-xl border transition-all ${
                !notification.read
                  ? "border-primary/30 shadow-sm"
                  : "border-border"
              }`}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getIconColor(
                      notification.type
                    )}`}
                  >
                    {getIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="text-foreground">{notification.title}</h4>
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="p-1 rounded-full hover:bg-accent transition-colors flex-shrink-0"
                      >
                        <X className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      {notification.message}
                    </p>

                    {notification.amount && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/50 rounded-full text-sm text-foreground mb-2">
                        <span>
                          ₹{notification.amount.toLocaleString("en-IN")}
                        </span>
                        {notification.dueDate && (
                          <>
                            <span className="text-muted-foreground">•</span>
                            <span className="text-muted-foreground">
                              Due: {notification.dueDate}
                            </span>
                          </>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {notification.time}
                      </span>

                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="text-xs text-primary hover:underline flex items-center gap-1"
                        >
                          Mark as read
                        </button>
                      )}
                    </div>

                    {notification.type === "repayment" && !notification.read && (
                      <button className="w-full mt-3 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm flex items-center justify-center gap-2">
                        <span>Pay Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Payment Reminders Card */}
      {unreadCount > 0 && (
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-5 border border-primary/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="text-foreground mb-1">Stay on Track</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Set up auto-pay to never miss an EMI payment and maintain your
                credit score.
              </p>
              <button className="text-sm text-primary hover:underline flex items-center gap-1">
                Enable Auto-Pay
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
