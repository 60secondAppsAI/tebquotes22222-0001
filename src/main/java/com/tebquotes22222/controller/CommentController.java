package com.tebquotes22222.controller;

import java.io.IOException;
import java.text.MessageFormat;
import java.util.List;
import java.util.ArrayList;
import java.time.LocalDate;
import java.time.ZoneId;


import com.tebquotes22222.util.Util;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.sql.Timestamp;
import java.util.Date;

import com.tebquotes22222.domain.Comment;
import com.tebquotes22222.dto.CommentDTO;
import com.tebquotes22222.dto.CommentSearchDTO;
import com.tebquotes22222.dto.CommentPageDTO;
import com.tebquotes22222.service.CommentService;
import com.tebquotes22222.dto.common.RequestDTO;
import com.tebquotes22222.dto.common.ResultDTO;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.multipart.MultipartFile;




@CrossOrigin(origins = "*")
@RequestMapping("/comment")
@RestController
public class CommentController {

	private final static Logger logger = LoggerFactory.getLogger(CommentController.class);

	@Autowired
	CommentService commentService;



	@RequestMapping(value="/", method = RequestMethod.GET)
	public List<Comment> getAll() {

		List<Comment> comments = commentService.findAll();
		
		return comments;	
	}

	@GetMapping(value = "/{commentId}")
	@ResponseBody
	public CommentDTO getComment(@PathVariable Integer commentId) {
		
		return (commentService.getCommentDTOById(commentId));
	}

 	@RequestMapping(value = "/addComment", method = RequestMethod.POST)
	public ResponseEntity<?> addComment(@RequestBody CommentDTO commentDTO, HttpServletRequest request) {

		RequestDTO requestDTO = new RequestDTO(request);
		ResultDTO result = commentService.addComment(commentDTO, requestDTO);
		
		return result.asResponseEntity();
	}

	@GetMapping("/comments")
	public ResponseEntity<CommentPageDTO> getComments(CommentSearchDTO commentSearchDTO) {
 
		return commentService.getComments(commentSearchDTO);
	}	

	@RequestMapping(value = "/updateComment", method = RequestMethod.POST)
	public ResponseEntity<?> updateComment(@RequestBody CommentDTO commentDTO, HttpServletRequest request) {
		RequestDTO requestDTO = new RequestDTO(request);
		ResultDTO result = commentService.updateComment(commentDTO, requestDTO);
		
//		if (result.isSuccessful()) {
//		}

		return result.asResponseEntity();
	}





}
