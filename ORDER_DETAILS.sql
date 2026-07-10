USE [pizza_place_db]
GO

/****** Object:  Table [dbo].[ORDER_DETAILS]    Script Date: 11/07/2026 2:18:38 am ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[ORDER_DETAILS](
	[ORDER_DETAILS_ID] [int] NOT NULL,
	[ORDER_ID] [int] NOT NULL,
	[PIZZA_ID] [varchar](20) NOT NULL,
	[QUANTITY] [int] NOT NULL
) ON [PRIMARY]
GO

