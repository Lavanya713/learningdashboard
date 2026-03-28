export const fetchCourses = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) {
      throw new Error("Failed to fetch courses");
    }

    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
};                                                                                                                                                                                                                                                                                    