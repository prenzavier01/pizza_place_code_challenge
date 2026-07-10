USE [pizza_place_db]
GO

/****** Object:  Table [dbo].[INGREDIENTS]    Script Date: 11/07/2026 2:19:57 am ******/
SET ANSI_NULLS ON
GO

SET QUOTED_IDENTIFIER ON
GO

CREATE TABLE [dbo].[INGREDIENTS](
	[ID] [int] IDENTITY(1,1) NOT NULL,
	[NAME] [varchar](50) NOT NULL,
	[STATUS] [varchar](10) NOT NULL
) ON [PRIMARY]
GO

