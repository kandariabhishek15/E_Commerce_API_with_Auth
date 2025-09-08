import { Cart } from '../Model/Cart.js'

//add to cart
export const addToCart = async (req, res) => {
    const { productId, title, price, qty } = req.body;

    const userId = req.user;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
        cart = new Cart({ userId, items: [] });
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() == productId);

    if (itemIndex > -1) {
        cart.items[itemIndex].qty += qty;
        cart.items[itemIndex].qty += price * qty;
    } else {
        cart.items.push({ productId, title, price, qty });
    }

    await cart.save();
    res.json({ message: "items added to cart", cart, success: true });
};

//get user cart
export const userCart = async (req, res) => {
    const userId = req.user

    let cart = await Cart.findOne({ userId })
    if (!cart) return res.json({ message: "cart not found" })

    res.json({ message: "user cart", cart })
}

//remove product from cart
export const removeProductFromCart = async (req, res) => {
    const productId = req.params.productId;
    const userId = req.user;

    let cart = await Cart.findOne({ userId });
    if (!cart) return res.json({ message: "cart not found" });

    cart.items = cart.items.filter((item.productId.toString() !== productId))
    await cart.save();
    res.json({ message: "product has been remove from cart" })


}


//clear cart 
export const clearCart = async (req, res) => {
    const userId = req.user;
    let cart = await Cart.findOne({ userId });
    if (!cart) {
        cart = new Cart({ items: [] })
    } else {
        cart.items = []
    }
    await cart.save();

    res.json({
        message: "user cart cleared"
    })
}



//decrease qty from cart
export const decreaseProductQty = async (req, res) => {

    const { productId, qty } = req.body;

    const userId = req.user;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
        cart = new Cart({ userId, items: [] });
    }

    const itemIndex = cart.items.findIndex((item) => item.productId.toString() == productId);

    if (itemIndex > -1) {
        const item = cart.items[itemIndex];
        if (item.qty > qty) {
            const pricePerUnit = item.price / item.qty
            item.qty -= qty;
            item.price -= pricePerUnit * qty;
        } else {
            cart.items.splice(itemIndex, 1)
        }
    } else {
        return res.json({ message: "invalid product id" })
    }

    await cart.save();
    res.json({ message: "items qty decreased", cart, success: true });

}