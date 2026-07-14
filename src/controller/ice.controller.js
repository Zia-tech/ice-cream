const IceCream= require('../model/ice.model');

const createIceCream = async (req, res) => {
    try {
        const iceCream = new IceCream(req.body);
        await iceCream.save();
        res.status(201).json({
            success: true,
            message: 'Ice cream created successfully',
            data: iceCream,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error creating ice cream',
            data: error,
        });
    }
};

const getAllIceCreams = async (req, res) => {
    try {
        const iceCreams = await IceCream.find();
        res.status(200).json({
            success: true,
            message: 'Ice creams retrieved successfully',
            data: iceCreams,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error retrieving ice creams',
            data: error,
        });
    }
};

  const getIceCreamById= async (req,res) => {
    try{
        const iceCream= await IceCream.findById(req.params.id);

    
    if (!iceCream) {
        return res.status(404).json({
            success:false,
            message:'ice cream not found',
        })
    }
    res.status(200).json({
        sucess:true,
        message:'ice cream retrieved successfully',
        data:iceCream,
    });

    
  } catch (error) {
    res.status(400).json({
        success: false,
        message: 'error retrieving ice cream',
        data: error
    })
  };
  }
const updateIceCream = async (req, res) => {
    try {
        const iceCream = await IceCream.findByIdAndUpdate(req.params.id ,req.body, {new: true});
        if (!iceCream) {
            return res.status(404).json({
                success: false,
                message: 'Ice cream not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Ice cream updated successfully',
            data: iceCream,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating ice cream',
            data: error,
        });
    }
};
const deleteIceCream = async (req, res) => {
    try {
        const iceCream = await IceCream.findByIdAndDelete(req.params.id);
        if (!iceCream) {
            return res.status(404).json({
                success: false,
                message: 'Ice cream not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Ice cream deleted successfully',
            data: iceCream,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error deleting ice cream',
            data: error,
        });
    }
};
module.exports = {
    createIceCream,
    getAllIceCreams,
    getIceCreamById,
    updateIceCream,
    deleteIceCream,
};
