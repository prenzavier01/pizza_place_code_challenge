USE [pizza_place_db]
GO

/****** Object:  Table [dbo].[ORDERS]    Script Date: 11/07/2026 2:19:20 am ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[ORDERS](
	[ID] [int] NOT NULL,
	[DATE] [date] NOT NULL,
	[TIME] [time](7) NOT NULL
) ON [PRIMARY]
GO

