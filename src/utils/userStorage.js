const USERS_STORAGE_KEY = "msaadaUsers";

export const defaultUsers = [
  { id: 1, firstName: "John", lastName: "Doe", payroll: "102938", floor: "3", dept: "HR", room: "Room 12", email: "john.doe@example.com", role: "Admin", status: "Active", created: "2025-02-15" },
  { id: 2, firstName: "Jane", lastName: "Smith", payroll: "847362", floor: "2", dept: "Finance", room: "Counter 4", email: "jane.smith@example.com", role: "User", status: "Inactive", created: "2025-03-01" },
  { id: 3, firstName: "Michael", lastName: "Johnson", payroll: "756392", floor: "4", dept: "IT", room: "Counter 7", email: "michael.johnson@example.com", role: "User", status: "Active", created: "2025-01-20" },
  { id: 4, firstName: "Emily", lastName: "Clark", payroll: "384756", floor: "1", dept: "Marketing", room: "Room 3", email: "emily.clark@example.com", role: "Manager", status: "Active", created: "2025-04-12" },
  { id: 5, firstName: "Daniel", lastName: "Lee", payroll: "958372", floor: "2", dept: "Support", room: "Counter 2", email: "daniel.lee@example.com", role: "User", status: "Inactive", created: "2025-05-09" },
  { id: 6, firstName: "Emma", lastName: "White", payroll: "123456", floor: "1", dept: "Finance", room: "Counter 5", email: "emma.white@example.com", role: "Admin", status: "Active", created: "2025-03-25" },
];

export const readUsers = () => {
  const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);

  if (!savedUsers) {
    return defaultUsers;
  }

  try {
    return JSON.parse(savedUsers);
  } catch {
    return defaultUsers;
  }
};

export const writeUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

export const addUser = (user) => {
  const users = readUsers();
  const updatedUsers = [...users, user];
  writeUsers(updatedUsers);
  return updatedUsers;
};
