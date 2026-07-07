package com.tebquotes22222.dao;

import java.util.List;
import java.util.Date;

import com.tebquotes22222.dao.GenericDAO;
import com.tebquotes22222.domain.Message;




import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;

public interface MessageDAO extends GenericDAO<Message, Integer> {
  
	List<Message> findAll();
	


}

