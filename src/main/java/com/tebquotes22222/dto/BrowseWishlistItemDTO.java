package com.tebquotes22222.dto;

import lombok.Getter;
import lombok.Setter;


@Getter @Setter
public class BrowseWishlistItemDTO {

	private Integer ownerId;

	private Integer wishlistItemId;

	private Integer wishlistItemStatus;
	
	private Integer nextOrPrevious;
}

