const activities = [
  {
    id: 1,
    type: "post",
    user: "Sathya",
    details: "Shared a new post",
    timestamp: Date.now() - 2 * 60 * 60 * 1000
  },
  {
    id: 2,
    type: "comment",
    user: "Boopathi",
    details: "Commented on posts",
    timestamp: Date.now() - 26 * 60 * 60 * 1000
  },
  {
    id: 3,
    type: "like",
    user: "Pavi",
    details: "Share Market",
    timestamp: Date.now() - 1 * 60 * 60 * 1000
  },
  {
    id: 4,
    type: "follow",
    user: "Jansi",
    details: "Followed Pavi",
    timestamp: Date.now() - 3 * 60 * 60 * 1000
  },
];

export default activities;
