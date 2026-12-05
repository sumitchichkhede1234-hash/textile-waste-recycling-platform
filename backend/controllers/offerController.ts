
import { Request, Response } from "express";
import { prisma } from "../config/db";

// Create a new buyer offer
export const createOffer = async (
  req: Request,
  res: Response
) => {
  try {
    const { listing_id, offered_price, message } = req.body;

    if (!listing_id || offered_price === undefined || offered_price === null) {
      return res.status(400).json({
        message: "Listing ID and offered price are required",
      });
    }

    if (!Number.isFinite(Number(offered_price)) || Number(offered_price) <= 0) {
      return res.status(400).json({
        message: "Offered price must be greater than zero",
      });
    }

    const listing = await prisma.textile_listings.findUnique({
      where: { id: Number(listing_id) },
    });

    if (!listing) {
      return res.status(404).json({
        message: "Listing not found",
      });
    }

    const buyerId = req.user!.id;

    const offer = await prisma.offers.create({
      data: {
        listing_id: Number(listing_id),
        buyer_id: buyerId,
        offered_price: Number(offered_price),
        message: message || null,
      },
    });

    return res.status(201).json({
      message: "Offer submitted successfully",
      offer,
    });
  } catch (error) {
    console.error("Offer Creation Error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// Update offer status by listing owner
export const updateOfferStatus = async (
  req: Request,
  res: Response
) => {
  try {
    const offerId = Number(req.params.id);
    const { status } = req.body;

    if (isNaN(offerId)) {
      return res.status(400).json({
        message: "Invalid offer ID",
      });
    }

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be accepted or rejected",
      });
    }

    const offer = await prisma.offers.findUnique({
      where: { id: offerId },
      include: { textile_listings: true },
    });

    if (!offer) {
      return res.status(404).json({
        message: "Offer not found",
      });
    }

    if (offer.textile_listings.user_id !== req.user!.id) {
      return res.status(403).json({
        message: "Only listing owner can update this offer",
      });
    }

    const updatedOffer = await prisma.offers.update({
      where: { id: offerId },
      data: { status },
    });

    return res.status(200).json({
      message: "Offer status updated successfully",
      offer: updatedOffer,
    });
  } catch (error) {
    console.error("Update Offer Status Error:", error);

    return res.status(500).json({
      message: "Failed to update offer status",
    });
  }
};

// GET OFFERS RECEIVED BY FACTORY
export const getReceivedOffers = async (
  req: Request,
  res: Response
) => {
  try {
    const factoryId = req.user!.id;

    const receivedOffers = await prisma.offers.findMany({
      where: {
        textile_listings: {
          user_id: factoryId,
        },
      },
      include: {
        users: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        textile_listings: {
          select: {
            id: true,
            title: true,
            category: true,
            quantity: true,
            location: true,
          },
        },
      },
      orderBy: {
        created_at: "desc",
      },
    });

    return res.status(200).json({
      message: "Received offers fetched successfully",
      count: receivedOffers.length,
      offers: receivedOffers,
    });
  } catch (error) {
    console.error("Get received offers error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
// FACTORY DASHBOARD STATISTICS
export const getFactoryDashboard = async (
  req: Request,
  res: Response
) => {
  try {
    const factoryId = req.user!.id;

    const totalListings = await prisma.textile_listings.count({
      where: {
        user_id: factoryId,
      },
    });

    const availableListings = await prisma.textile_listings.count({
      where: {
        user_id: factoryId,
        status: "available",
      },
    });

    const receivedOffers = await prisma.offers.count({
      where: {
        textile_listings: {
          user_id: factoryId,
        },
      },
    });

    const acceptedOffers = await prisma.offers.count({
      where: {
        textile_listings: {
          user_id: factoryId,
        },
        status: "accepted",
      },
    });

    return res.status(200).json({
      message: "Factory dashboard statistics fetched successfully",
      dashboard: {
        totalListings,
        availableListings,
        receivedOffers,
        acceptedOffers,
      },
    });
  } catch (error) {
    console.error("Factory dashboard error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};