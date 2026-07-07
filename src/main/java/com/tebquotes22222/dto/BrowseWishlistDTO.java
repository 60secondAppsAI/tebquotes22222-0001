package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseWishlistDTO {

	private Integer ownerId;

	private Integer wishlistId;

	private Integer wishlistStatus;
	
	private Integer nextOrPrevious;
}

