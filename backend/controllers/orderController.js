import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js'


/////// Placing order using COD Method 

const placeOrder = async (req , res) => {

      console.log("🔥 Place order API called");   
    try {
        const { userId ,items , amount , address} =  req.body;

        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod:"COD",
            payment:false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

     await userModel.findByIdAndUpdate(userId, { cartData: {} })


        res.json({success:true , message: "Order Place"})

    } catch (error) {
        console.log(error);
        res.json({success:false , message:error.message})
        
    }
}

///////// All Order Data Admin Panel

const allOrders = async (req , res) => {

    try {
        const orders = await orderModel.find({})
        res.json({success : true , orders})

    } catch (error) {
         console.log(error);
        res.json({ success:false , message:error.message });
    }
}

///////   USer Order Data For Frontend 

const userOrders = async (req , res) => {
    try {

        const { userId } = req.body

        const orders = await orderModel.find({ userId });
        console.log( orders);

        res.json({ success: true, orders });
    } catch (error) {
        console.log(error);
        res.json({ success:false , message:error.message });
    }
}


////////  Udate Order Status From Admin Panel

const updateStatus = async (req , res) => {
    try {
        const {orderId , status} = req.body

        await orderModel.findByIdAndUpdate(orderId, {status})
        res.json({success : true , message :'Status Updated'})
    } catch (error) {
         console.log(error);
        res.json({ success:false , message:error.message });
    }
}

export {placeOrder ,  allOrders , userOrders , updateStatus }