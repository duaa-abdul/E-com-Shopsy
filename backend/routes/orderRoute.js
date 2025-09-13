import express from 'express'
import { placeOrder , allOrders , userOrders , updateStatus } from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()


///// Admin Feature
orderRouter.post('/list' , adminAuth , allOrders)
orderRouter.post('/status' , adminAuth , updateStatus)

///// Payment Feature 
orderRouter.post('/place' , authUser , placeOrder)

///// User Feature

orderRouter.post('/userorder' , authUser , userOrders)

export default orderRouter