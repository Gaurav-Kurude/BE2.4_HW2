const { initializeDatabase } = require("./db/db.connect");
const Hotel = require("./models/hotel.models");
initializeDatabase();

const newHotel1 = {
  name: "New Hotel",
  category: "Mid-Range",
  location: "123 Main Street, Frazer Town",
  rating: 4.0,
  reviews: [],
  website: "https://hotel-example.com",
  phoneNumber: "+1234567890",
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  amenities: ["Laundry", "Room Service"],
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: false,
  isSpaAvailable: false,
  isRestaurantAvailable: true,
  photos: ["https://example.com/hotel-photo1.jpg", "https://example.com/hotel-photo2.jpg"],
};

const newHotel2 = {
  name: "Sunset Resort",
  category: "Resort",
  location: "12 Main Road, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://sunset-example.com",
  phoneNumber: "+1299655890",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  amenities: ["Room Service", "Horse riding", "Boating", "Kids Play Area", "Bar"],
  priceRange: "$$$$ (61+)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: true,
  isSpaAvailable: true,
  isRestaurantAvailable: true,
  photos: ["https://example.com/hotel2-photo1.jpg", "https://example.com/hotel2-photo2.jpg"],
};

async function createHotel(newHotel){
    try {
        const hotel = new Hotel(newHotel);
        const saveHotel = await hotel.save();
        console.log("New Hotel Data", saveHotel);
    } catch (error) {
        console.error('Error creating hotel', error);
    }
}

// createHotel(newHotel1);
// createHotel(newHotel2);


// read all hotels from the database
async function allHotels() {
   try{
     const Hotels = await Hotel.find();
     console.log(Hotels); 
   } catch(error){
    throw error
   }
}
// allHotels();


// read a hotel by its name
async function hotelByName(hotelName){
    try{
      const hotel = await Hotel.findOne({name: hotelName})
    } catch(error) {
        throw error
    }
}
// hotelByName("Lake View");


// read all hotels which offers parking space
async function allHotels(parkingAvailable){
    try{
     const hotels = await Hotel.find({isParkingAvailable: parkingAvailable });
     console.log(hotels);
    }catch(error){
        throw error
    }
}
// allHotels(true);


// read all hotels which has restaurant available
async function restaurantAvailable(isRestaurantAvailable){
    try{
      const restaurant = await Hotel.find({isRestaurantAvailable: isRestaurantAvailable});
      console.log(restaurant);
    } catch (error){
        throw error
    }
}
// restaurantAvailable(true);


// read all hotels by category ("Mid-Range")
async function hotelsByCategory(hotelsCategory){
    try{
      const hotelCategory = await Hotel.find({category: hotelsCategory});
      console.log(hotelCategory);
    } catch(error){
        throw error
    }
}
// hotelsByCategory("Mid-Range");


//  read all hotels by price range ("$$$$ (61+)")
async function priceRange(hotelsPrice){
    try{
      const hotelPrice = await Hotel.find({priceRange:hotelsPrice});
      console.log(hotelPrice)
    } catch(error) {
        throw error
    }
}
// priceRange("$$$$ (61+)")


//  read all hotels with 4.0 rating
async function hotelRating(hotelsRating){
    try{
      const ratingsHotel = await Hotel.find({rating:hotelsRating});
      console.log(ratingsHotel);
    } catch(error){
        throw error
    }
}
// hotelRating(4);


//  read a hotel by phone number ("+1299655890")
async function hotelByPhoneNumber(phoneNumber){
    try{
      const hotelNumber = await Hotel.findOne({phoneNumber: phoneNumber});
      console.log(hotelNumber);
    } catch(error){
        throw error
    }
}
// hotelByPhoneNumber("+1299655890")


// find hotel by it's Id and update checkTimeOut
async function updateHotel (hotelId, dataToUpdate){
    try{
      const updatedHotel = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate,{new:true});
      console.log(updatedHotel);
    } catch(error){
        console.log("Error in updating hotel data", error);
    }
}
// updateHotel ("6a3c1d5775934f7837410a41",{checkOutTime: "11.00 AM"});


// update hotel rating
async function updateHotelRating(hotelName, dataToUpdate){
    try{
      const updatedHotelRating = await Hotel.findOneAndUpdate({name:hotelName},{
rating: "4.2"}, {new: true});
console.log(updatedHotelRating)
    } catch(error){
        console.log("Error in updating hotel rating", error);
    }
}
// updateHotelRating("Sunset Resort",)


// updating hotel phone Number by using it's phone number
async function updateHotelPhone(hotelPhone, dataToUpdate){
    try{
      const updatedHotelsPhoneNumber = await Hotel.findOneAndUpdate({phoneNumber:hotelPhone}, {phoneNumber:dataToUpdate}, {new:true});
      console.log(updatedHotelsPhoneNumber);
    } catch(error){
        console.log("Error in updating hotel's phone number",error);
    }
}
// updateHotelPhone("+1299655890", "+1997687392");



// deleting data from DB by using Id
async function deleteHotelById(hotelId){
    try{
      const deleteHotel = await Hotel.findByIdAndDelete(hotelId);
      console.log(deleteHotel);
    } catch(error){
      console.log("Error in deleting hotel", error);
    }
}
// deleteHotelById("6a3c1d5775934f7837410a41");



// deleting data from DB by using phone number
async function deleteHotelByPhoneNumber(hotelPhoneNumber){
    try{
      const deleteHotelByUsingNumber = await Hotel.findOneAndDelete({phoneNumber: hotelPhoneNumber});
      console.log(deleteHotelByUsingNumber);
    } catch(error){
        console.log("Error in deleting hotel", error);
    }
}
// deleteHotelByPhoneNumber("+1997687392");