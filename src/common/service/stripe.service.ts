import Stripe from "stripe";

export class StripeService {
private stripe=new Stripe(process.env.STRIPE_SECRET_KEY as string)

constructor(){}
    
createCheckoutSession=async(
           {line_items,
            discounts,
            metadata,
            customer_email
            }:
            {
                line_items:[],
                discounts?:Stripe.Checkout.SessionCreateParams.Discount[],
                metadata:{},
                customer_email:string
            })=>{

                const session=await this.stripe.checkout.sessions.create({
                    payment_method_types:["card"],
                    mode:"payment",
                    customer_email,
                    metadata,
                    success_url:"http://localhost:3000/order/success",
                    cancel_url:"http://localhost:3000/order/cancel",                
                    line_items,
                    discounts,
                })

                return session 
            }

createCoupon=async(
    {percent_off,
    }:
    {
        percent_off:number,
    })=>{

        const coupon=await this.stripe.coupons.create({
            percent_off,
            duration:"once",
        })

 }

 createRefundPayment=async(
    {
    payment_intent
 }:
 {
    payment_intent:string
}
)=>{
    const refund=await this.stripe.refunds.create({
        reason:"requested_by_customer",
        payment_intent
    })
}
}   