import { Request, Response } from "express";
import { prisma } from "../config/db";


export const createListing = async (req: Request, res: Response) => {
  try {
    const {
      title,
      description,
      category,
      quantity,
      unit,
      location,
      expected_price,
    } = req.body;

    // Check required fields
    if (!title || !category || !quantity || !unit || !location) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    // Get logged-in user ID from JWT token
    const userId = req.user!.id;

    // Create listing
    const listing = await prisma.textile_listings.create({
      data: {
        user_id: userId,
        title,
        description,
        category,
        quantity,
        unit,
        location,
        expected_price,
      },
    });

    return res.status(201).json({
      message: "Textile waste listing created successfully",
      listing,
    });
  } catch (error) {
    console.error("Create listing error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// GET ALL TEXTILE WASTE LISTINGS
export const getAllListings = async (req: Request, res: Response) => {
  try {
    const listings = await prisma.textile_listings.findMany({
      orderBy: {
        created_at: "desc",
      },
    });

    return res.status(200).json({
      message: "Listings fetched successfully",
      totalListings: listings.length,
      listings,
    });
  } catch (error) {
    console.error("Get listings error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
// GET TEXTILE WASTE LISTING BY ID
export const getListingById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid listing ID",
      });
    }

    const listing = await prisma.textile_listings.findUnique({
      where: { id },
    });

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    return res.status(200).json({
      message: "Listing fetched successfully",
      listing,
    });
  } catch (error) {
    console.error("Get listing by ID error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
// UPDATE TEXTILE WASTE LISTING
export const updateListing = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid listing ID",
      });
    }

    const {
      title,
      description,
      category,
      quantity,
      unit,
      location,
      expected_price,
    } = req.body;
    // Check listing ownership

    const existingListing = await prisma.textile_listings.findUnique({
      where: { id },
    });

    if (!existingListing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }
    // Check listing ownership
if (existingListing.user_id !== req.user?.id) {
  return res.status(403).json({
    message: "You can only update your own listings",
  });
}
    const updatedListing = await prisma.textile_listings.update({
      where: { id },
      data: {
        title,
        description,
        category,
        quantity,
        unit,
        location,
        expected_price,
      },
    });

    return res.status(200).json({
      message: "Listing updated successfully",
      listing: updatedListing,
    });
  } catch (error) {
    console.error("Update listing error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// DELETE TEXTILE WASTE LISTING
export const deleteListing = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Invalid listing ID"
      });
    }

    const existingListing = await prisma.textile_listings.findUnique({
      where: { id }
    });

    if (!existingListing) {
      return res.status(404).json({
        message: "Listing not found"
      });
    }

    // Check whether listing belongs to logged-in user
    if (existingListing.user_id !== req.user?.id) {
      return res.status(403).json({
        message: "You can only delete your own listings"
      });
    }

    await prisma.textile_listings.delete({
      where: { id }
    });

    return res.status(200).json({
      message: "Textile waste listing deleted successfully"
    });

  } catch (error) {
    console.error("Delete listing error:", error);

    return res.status(500).json({
      message: "Internal server error"
    });
  }
};
