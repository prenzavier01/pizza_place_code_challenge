USE [pizza_place_db]
GO

/****** Object:  Table [dbo].[PIZZA_TYPES]    Script Date: 11/07/2026 2:19:42 am ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[PIZZA_TYPES](
	[PIZZA_TYPE_ID] [varchar](20) NOT NULL,
	[NAME] [varchar](50) NOT NULL,
	[CATEGORY] [varchar](10) NOT NULL,
	[INGREDIENTS] [varchar](1000) NOT NULL,
	[STATUS] [varchar](10) NOT NULL
) ON [PRIMARY]
GO

