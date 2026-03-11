import { test, request } from '@playwright/test';

const BASE_URL = "https://petstore.swagger.io/v2";
const API_KEY = "special-key";

const headers = {
  "api_key": API_KEY,
  "Content-Type": "application/json"
};

const validStatus = ["available", "pending", "sold"];

// Add Pet
async function addPet(apiContext: any, petId: number, name?: string, status: string = "available", photoUrls?: string[], tags?: any[]) {

  // Validate mandatory fields
  if (!name || !photoUrls) {
    console.log("Invalid input: name and photoUrls are mandatory");
    return { status_code: 400, message: "Invalid input" };
  }

  if (!validStatus.includes(status.toLowerCase())) {
    console.log(`Invalid status ${status}`);
    return { status_code: 400, message: "Invalid status" };
  }


  
  if (!Array.isArray(photoUrls) || photoUrls.length === 0) {
    console.log("Invalid photoUrls list");
    return { status_code: 400, message: "Invalid photoUrls" };
  }

  if (!tags) tags = [];

  const petData = {
    id: petId,
    name: name,
    photoUrls: photoUrls,
    tags: tags,
    status: status.toLowerCase()
  };

  const response = await apiContext.post(`${BASE_URL}/pet`, {
    headers,
    data: petData
  });

  if (response.status() === 200) {
    console.log(`Pet '${name}' added successfully`);
  } else {
    console.log("Failed to add pet", response.status());
  }

  return await response.json();
}



async function checkIfExistsById(apiContext: any, petId: number) {

  const response = await apiContext.get(`${BASE_URL}/pet/${petId}`, {
    headers
  });

  if (response.status() === 200) {

    const pet = await response.json();

    console.log(`Pet with ID ${petId} exists`);
    console.log("Name:", pet.name);
    console.log("Status:", pet.status);
    console.log("Photo URLs:", pet.photoUrls);
    console.log("Tags:", pet.tags);

    return true;

  } else if (response.status() === 404) {

    console.log(`Pet with ID ${petId} does NOT exist`);
    return false;

  } else {

    console.log("Error retrieving pet:", response.status());
    return false;

  }
}


test('PetStore API Test', async () => {

  const apiContext = await request.newContext();

  const petId = 89898;
  const petName = "Pet";
  const petStatus = "Sold";
  const petPhotos = ["https://example.com/photo1.jpg"];
  const petTags = [{ id: 1, name: "DEMO" }];

  // Add Pet
  const result = await addPet(
    apiContext,
    petId,
    petName,
    petStatus,
    petPhotos,
    petTags
  );

  console.log("AddPet Response:", result);


  await checkIfExistsById(apiContext, petId);

});