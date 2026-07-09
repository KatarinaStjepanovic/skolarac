export const handleChange = (e, setUser, section) => {
  const { name, value } = e.target;
  setUser((prev) => ({
    ...prev,
    [section]: {
      ...prev[section],
      [name]: value,
    },
  }));
};
