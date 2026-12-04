
import { Request, Response } from "express";
import { prisma } from "../config/db";

export const getRecyclerMatches = async (
  req: Request,
  res: Response
) => {
  try {
    const listingId = Number(req.params.listingId);

    if (isNaN(listingId)) {
      return res.status(400).json({
        message: "Invalid listing ID",
      });
    }

    const listing = await prisma.textile_listings.findUnique({
      where: { id: listingId },
    });

    if (!listing) {
      return res.status(404).json({
        message: "Textile listing not found",
      });
    }

    const recyclers = await prisma.recycler_profiles.findMany({
      where: {
        location: listing.location,
      },
      include: {
        users: true,
      },
    });

    const matches = recyclers.filter((recycler) => {
      if (!recycler.accepted_categories) {
        return true;
      }

      return recycler.accepted_categories
        .toLowerCase()
        .includes(listing.category.toLowerCase());
    });

    return res.status(200).json({
      message: "Recycler matching completed",
      listing: {
        id: listing.id,
        category: listing.category,
        location: listing.location,
      },
      matches,
    });
  } catch (error) {
    console.error("Recycler Matching Error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};
