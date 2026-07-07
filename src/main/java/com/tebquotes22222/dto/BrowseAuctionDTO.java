package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseAuctionDTO {

	private Integer ownerId;

	private Integer auctionId;

	private Integer auctionStatus;
	
	private Integer nextOrPrevious;
}

